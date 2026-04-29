const fs = require("node:fs");
const path = require("node:path");
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const {
  ListToolsRequestSchema,
  CallToolRequestSchema
} = require("@modelcontextprotocol/sdk/types.js");

const APP_BASE_URL = process.env.APP_BASE_URL || "http://localhost:3000";
const LOG_FILE = path.resolve(process.cwd(), "logs", "mcp.log");
fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
const TRANSACTION_TYPES = ["income", "expense"];

function summarize(value) {
  const text = JSON.stringify(value);
  return text.length > 500 ? `${text.slice(0, 500)}...` : text;
}

function audit(tool, input, output, durationMs) {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    tool,
    durationMs,
    input: summarize(input),
    output: summarize(output)
  });
  fs.appendFileSync(LOG_FILE, `${line}\n`);
}

async function callApi(toolName, input, requestFactory, successCode, successMessage, failureCode) {
  const startedAt = Date.now();

  try {
    const request = requestFactory();
    const response = await fetch(request.url, request.options);
    const rawBody = await response.text();
    let body = null;
    if (rawBody) {
      try {
        body = JSON.parse(rawBody);
      } catch {
        body = { raw: rawBody };
      }
    }
    const result = response.ok
      ? {
          status: "success",
          code: successCode,
          message: successMessage,
          data: body?.data ?? body
        }
      : {
          status: "error",
          code: failureCode,
          message: body?.message || body?.error || "Request failed",
          data: body?.data ?? null
        };

    audit(toolName, input, result, Date.now() - startedAt);
    return result;
  } catch (error) {
    const result = {
      status: "error",
      code: `${failureCode}_NETWORK`,
      message: error instanceof Error ? error.message : "Unknown network error",
      data: null
    };
    audit(toolName, input, result, Date.now() - startedAt);
    return result;
  }
}

async function checkAccount(accountId) {
  return callApi(
    "check_account",
    { accountId },
    () => ({
      url: `${APP_BASE_URL}/api/accounts/${accountId}`,
      options: { method: "GET" }
    }),
    "ACCOUNT_CHECK_OK",
    "Account check completed",
    "ACCOUNT_CHECK_FAILED"
  );
}

async function checkBalance(accountId) {
  return callApi(
    "check_balance",
    { accountId },
    () => ({
      url: `${APP_BASE_URL}/api/accounts/${accountId}/balance`,
      options: { method: "GET" }
    }),
    "ACCOUNT_BALANCE_OK",
    "Balance check completed",
    "ACCOUNT_BALANCE_FAILED"
  );
}

async function listTransactions(type, page, pageSize) {
  const query = new URLSearchParams();
  if (type && TRANSACTION_TYPES.includes(type)) query.set("type", type);
  if (typeof page === "number" && Number.isFinite(page) && page > 0) query.set("page", String(page));
  if (typeof pageSize === "number" && [20, 50, 100].includes(pageSize)) {
    query.set("pageSize", String(pageSize));
  }
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return callApi(
    "list_transactions",
    { type: type ?? null, page: page ?? null, pageSize: pageSize ?? null },
    () => ({
      url: `${APP_BASE_URL}/api/transactions${suffix}`,
      options: { method: "GET" }
    }),
    "TRANSACTION_LIST_OK",
    "Transactions listed successfully",
    "TRANSACTION_LIST_FAILED"
  );
}

async function createTransaction(payload) {
  return callApi(
    "create_transaction",
    payload,
    () => ({
      url: `${APP_BASE_URL}/api/transactions`,
      options: {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    }),
    "TRANSACTION_CREATE_OK",
    "Transaction created successfully",
    "TRANSACTION_CREATE_FAILED"
  );
}

async function updateTransaction(transactionId, payload) {
  return callApi(
    "update_transaction",
    { transactionId, ...payload },
    () => ({
      url: `${APP_BASE_URL}/api/transactions/${transactionId}`,
      options: {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    }),
    "TRANSACTION_UPDATE_OK",
    "Transaction updated successfully",
    "TRANSACTION_UPDATE_FAILED"
  );
}

async function deleteTransaction(transactionId) {
  return callApi(
    "delete_transaction",
    { transactionId },
    () => ({
      url: `${APP_BASE_URL}/api/transactions/${transactionId}`,
      options: { method: "DELETE" }
    }),
    "TRANSACTION_DELETE_OK",
    "Transaction deleted successfully",
    "TRANSACTION_DELETE_FAILED"
  );
}

async function listCategories(type) {
  const query = new URLSearchParams();
  if (type) query.set("type", type);
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return callApi(
    "list_categories",
    { type: type ?? null },
    () => ({
      url: `${APP_BASE_URL}/api/categories${suffix}`,
      options: { method: "GET" }
    }),
    "CATEGORY_LIST_OK",
    "Categories listed successfully",
    "CATEGORY_LIST_FAILED"
  );
}

async function createCategory(payload) {
  return callApi(
    "create_category",
    payload,
    () => ({
      url: `${APP_BASE_URL}/api/categories`,
      options: {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    }),
    "CATEGORY_CREATE_OK",
    "Category created successfully",
    "CATEGORY_CREATE_FAILED"
  );
}

const server = new Server(
  {
    name: "account-checker",
    version: "1.0.0"
  },
  {
    capabilities: { tools: {} }
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "check_account",
      description: "Check account information by account id via app API",
      inputSchema: {
        type: "object",
        properties: {
          accountId: { type: "number" }
        },
        required: ["accountId"],
        additionalProperties: false
      }
    },
    {
      name: "check_balance",
      description: "Check account balance by account id via app API",
      inputSchema: {
        type: "object",
        properties: {
          accountId: { type: "number" }
        },
        required: ["accountId"],
        additionalProperties: false
      }
    },
    {
      name: "list_transactions",
      description: "List transactions with optional type, page, and page size",
      inputSchema: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["income", "expense"] },
          page: { type: "number" },
          pageSize: { type: "number", enum: [20, 50, 100] }
        },
        additionalProperties: false
      }
    },
    {
      name: "create_transaction",
      description: "Create a new transaction via app API",
      inputSchema: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["income", "expense"] },
          amount: { type: "number" },
          description: { type: "string" },
          categoryId: { type: "number" },
          date: { type: "string" },
          note: { type: "string" }
        },
        required: ["type", "amount", "description", "categoryId", "date"],
        additionalProperties: false
      }
    },
    {
      name: "update_transaction",
      description: "Update a transaction by transaction id",
      inputSchema: {
        type: "object",
        properties: {
          transactionId: { type: "number" },
          type: { type: "string", enum: ["income", "expense"] },
          amount: { type: "number" },
          description: { type: "string" },
          categoryId: { type: "number" },
          date: { type: "string" },
          note: { type: "string" }
        },
        required: ["transactionId"],
        additionalProperties: false
      }
    },
    {
      name: "delete_transaction",
      description: "Delete a transaction by transaction id",
      inputSchema: {
        type: "object",
        properties: {
          transactionId: { type: "number" }
        },
        required: ["transactionId"],
        additionalProperties: false
      }
    },
    {
      name: "list_categories",
      description: "List categories with optional type filter",
      inputSchema: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["income", "expense", "both"] }
        },
        additionalProperties: false
      }
    },
    {
      name: "create_category",
      description: "Create a category via app API",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string" },
          type: { type: "string", enum: ["income", "expense", "both"] },
          color: { type: "string" },
          icon: { type: "string" }
        },
        required: ["name", "type"],
        additionalProperties: false
      }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const supportedTools = [
    "check_account",
    "check_balance",
    "list_transactions",
    "create_transaction",
    "update_transaction",
    "delete_transaction",
    "list_categories",
    "create_category"
  ];

  if (!supportedTools.includes(request.params.name)) {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({
            status: "error",
            code: "TOOL_NOT_FOUND",
            message: "Unknown tool name",
            data: null
          })
        }
      ],
      isError: true
    };
  }

  const args = request.params.arguments ?? {};
  let result;
  if (request.params.name === "check_account") {
    result = await checkAccount(Number(args.accountId));
  } else if (request.params.name === "check_balance") {
    result = await checkBalance(Number(args.accountId));
  } else if (request.params.name === "list_transactions") {
    result = await listTransactions(args.type, args.page, args.pageSize);
  } else if (request.params.name === "create_transaction") {
    result = await createTransaction(args);
  } else if (request.params.name === "update_transaction") {
    const transactionId = Number(args.transactionId);
    const payload = { ...args };
    delete payload.transactionId;
    result = await updateTransaction(transactionId, payload);
  } else if (request.params.name === "list_categories") {
    result = await listCategories(args.type);
  } else if (request.params.name === "create_category") {
    result = await createCategory(args);
  } else {
    result = await deleteTransaction(Number(args.transactionId));
  }

  return {
    content: [{ type: "text", text: JSON.stringify(result) }],
    isError: result.status === "error"
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("account-checker server failed:", error);
  process.exit(1);
});
