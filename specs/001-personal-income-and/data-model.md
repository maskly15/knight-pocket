## Data Model: Personal Income and Expense Tracking MVP

## Entity: Category

### Fields
- `id` (integer, primary key, auto increment)
- `name` (text, required, unique)
- `type` (enum: `income` | `expense` | `both`, required, default `both`)
- `color` (text, required, default hex value)
- `icon` (text, optional/default icon key)
- `createdAt` (timestamp, required)

### Validation Rules
- `name` length: 1..100
- `name` must be unique (case-insensitive uniqueness recommended)
- `color` must be valid hex format (e.g. `#22c55e`)
- `type` must be one of allowed enum values

### Relationships
- One category has many transactions.
- Category delete is restricted when related transactions exist.

## Entity: Transaction

### Fields
- `id` (integer, primary key, auto increment)
- `type` (enum: `income` | `expense`, required)
- `amount` (real/decimal, required, > 0)
- `description` (text, required)
- `categoryId` (integer, required, foreign key to Category)
- `date` (text/date, required, ISO `YYYY-MM-DD`)
- `note` (text, optional)
- `createdAt` (timestamp, required)
- `updatedAt` (timestamp, required)

### Validation Rules
- `amount` must be positive
- `description` length: 1..200
- `date` must match ISO date format
- `categoryId` must reference an existing category
- `type` and selected category type must be compatible (`both` always allowed)

### Relationships
- Many transactions belong to one category.

## Read Model: ReportSummary

### Fields
- `totalIncome` (number)
- `totalExpense` (number)
- `balance` (number)
- `byPeriod[]` with `label`, `income`, `expense`
- `byCategory[]` with `categoryId`, `categoryName`, `color`, `total`, `percentage`

### Derivation Rules
- `balance = totalIncome - totalExpense`
- `byPeriod` groups by selected report granularity
- `byCategory` uses expense totals for pie chart display

## Read Model: TransactionListPage

### Query Inputs
- `type` (optional enum: `income` | `expense`)
- `page` (integer, optional, default `1`, minimum `1`)
- `pageSize` (integer, required set: `20` | `50` | `100`, default `50`)

### Response Fields
- `data[]` transaction rows for current page
- `meta.page` current page number
- `meta.pageSize` selected page size
- `meta.total` total records matching filter
- `meta.totalPages` derived from `total` and `pageSize`

### Derivation Rules
- `offset = (page - 1) * pageSize`
- `totalPages = ceil(total / pageSize)` with minimum `1` when total is `0`

## State Transitions

### Transaction
- `created` -> `updated` -> `deleted` (hard delete for MVP)

### Category
- `created` -> `updated`
- `created/updated` -> `delete_rejected` when linked transactions exist
- `created/updated` -> `deleted` only when no linked transactions exist
