#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "[1/5] Checking app availability..."
if ! curl -fsS "http://localhost:3000/api/accounts/1" >/dev/null 2>&1; then
  echo "App is not reachable at http://localhost:3000."
  echo "Start it first: docker compose up --build -d"
  exit 1
fi
echo "App is reachable."

echo "[2/5] Running MCP tools/list + account checks..."
python3 - <<'PY'
import subprocess, json
cwd='.'
msgs=[
  {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test-mcp","version":"1.0"}}},
  {"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}},
  {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"check_account","arguments":{"accountId":1}}},
  {"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"check_balance","arguments":{"accountId":1}}}
]
input_data='\n'.join(json.dumps(m) for m in msgs)+'\n'
res=subprocess.run(['node','mcp/account-checker.js'],cwd=cwd,input=input_data,text=True,capture_output=True,timeout=30)
print(res.stdout)
if res.stderr.strip():
  print("STDERR:", res.stderr)
if res.returncode != 0:
  raise SystemExit(res.returncode)
PY

echo "[3/5] Creating test category via MCP..."
CATEGORY_ID="$(python3 - <<'PY'
import subprocess, json, time
cwd='.'
name='MCP Test Cat ' + str(int(time.time()))
msgs=[
  {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test-mcp","version":"1.0"}}},
  {"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"create_category","arguments":{"name":name,"type":"expense","color":"#ef4444","icon":"tag"}}}
]
input_data='\n'.join(json.dumps(m) for m in msgs)+'\n'
res=subprocess.run(['node','mcp/account-checker.js'],cwd=cwd,input=input_data,text=True,capture_output=True,timeout=30)
if res.returncode != 0:
  raise SystemExit(res.returncode)
lines=[ln for ln in res.stdout.splitlines() if ln.strip()]
payload=json.loads(lines[-1])
text=payload["result"]["content"][0]["text"]
data=json.loads(text)
print(data["data"]["id"])
PY
)"
echo "Created category id: ${CATEGORY_ID}"

echo "[4/5] Running transaction CRUD via MCP..."
python3 - <<PY
import subprocess, json
cwd='.'
category_id=int("${CATEGORY_ID}")
msgs=[
  {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test-mcp","version":"1.0"}}},
  {"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"create_transaction","arguments":{"type":"expense","amount":123000,"description":"MCP smoke transaction","categoryId":category_id,"date":"2026-04-29","note":"created by test-mcp.sh"}}},
  {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_transactions","arguments":{"limit":5}}},
  {"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"update_transaction","arguments":{"transactionId":1,"amount":125000,"note":"updated by test-mcp.sh"}}},
  {"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"delete_transaction","arguments":{"transactionId":1}}},
  {"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"list_categories","arguments":{"type":"expense"}}}
]
input_data='\\n'.join(json.dumps(m) for m in msgs)+'\\n'
res=subprocess.run(['node','mcp/account-checker.js'],cwd=cwd,input=input_data,text=True,capture_output=True,timeout=30)
print(res.stdout)
if res.stderr.strip():
  print("STDERR:", res.stderr)
if res.returncode != 0:
  raise SystemExit(res.returncode)
PY

echo "[5/5] Latest MCP audit logs:"
if [[ -f "logs/mcp.log" ]]; then
  tail -n 20 "logs/mcp.log"
else
  echo "No logs/mcp.log found."
fi

echo "MCP smoke test completed."
