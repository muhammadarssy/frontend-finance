# Wireframe (Low-Fidelity) — Personal Finance + Investing App

> Format ini dibuat supaya gampang kamu jadikan acuan UI/UX + backlog development.

---

## 0) Struktur Navigasi (Recommended)
**Bottom Navigation (Mobile):**
1. Home
2. Transactions
3. Invest
4. Reports
5. Settings

**Top Quick Actions (Home):**
- + Expense
- + Income
- + Transfer
- + Buy / Sell (Invest)

---

## 1) Auth Flow
### 1.1 Login Screen
- Logo + App name
- Input: Email
- Input: Password
- Button: Login
- Link: Register
- Link: Forgot password
- (Optional) Button: Continue with Google

### 1.2 Register Screen
- Input: Name
- Input: Email
- Input: Password
- Button: Create account

### 1.3 Forgot Password
- Input: Email
- Button: Send reset link

---

## 2) Home (Dashboard)
### 2.1 Home Layout
**Header**
- Greeting + Profile icon
- Quick Search icon

**Card: Net Worth Summary**
- Net Worth total
- Breakdown kecil: Cash/Bank + Investment - Debt

**Card: This Month Overview**
- Income bulan ini
- Expense bulan ini
- Cashflow (income - expense)

**Card: Budget Status**
- Progress bar budget total
- Top 3 kategori mendekati limit

**Card: Investment Snapshot**
- Total portfolio value
- Today change (±)
- Unrealized P/L
- Button: View Portfolio

**Section: Recent Activity**
- List 5 transaksi terakhir (finance + invest)

**Floating Action Button (+)**
- Add Expense
- Add Income
- Add Transfer
- Add Investment Transaction

---

## 3) Transactions (Finance)
### 3.1 Transaction List
**Header**
- Title: Transactions
- Filter icon
- Date range selector (This month)

**Filters (Drawer/Modal)**
- Type: Income / Expense / Transfer
- Account
- Category
- Tag
- Amount range

**List Item**
- Icon kategori
- Title (category / note)
- Account
- Date/time
- Amount (+/-)

### 3.2 Add Transaction (Expense/Income)
- Toggle: Expense | Income
- Input: Amount
- Dropdown: Category
- Dropdown: Account
- Input: Date (default now)
- Input: Note
- Tags (optional)
- Upload receipt (optional)
- Button: Save

### 3.3 Transfer Screen
- Input: Amount
- From account
- To account
- Date
- Note
- Button: Save

---

## 4) Accounts (Wallet)
### 4.1 Accounts List
- Total balance all accounts
- Card list:
  - Account name
  - Balance
  - Last updated
- Button: + Add Account

### 4.2 Account Detail
- Account summary (balance)
- Transaction history (filter by type)
- Button: Edit account

### 4.3 Add/Edit Account
- Account name
- Type: Cash / Bank / E-wallet / Investment account
- Starting balance
- Currency (optional)
- Button: Save

---

## 5) Budget
### 5.1 Budget Overview
- Budget total (bulan ini)
- Progress bar (spent vs remaining)
- List budget per kategori:
  - Category
  - Spent / Limit
  - Progress bar
- Button: Set Budget

### 5.2 Set Budget
- Choose month
- Total budget (optional)
- Add budget per kategori
- Button: Save

---

## 6) Bills & Recurring
### 6.1 Bills List
- Upcoming bills (sorted by due date)
- Bill item:
  - Name
  - Amount
  - Due date
  - Status: Unpaid/Paid
- Button: + Add Bill

### 6.2 Add/Edit Bill
- Bill name
- Amount
- Category
- Account
- Due date
- Repeat: Monthly / Weekly / Custom
- Reminder: H-7/H-3/H-1
- Button: Save

### 6.3 Recurring Transactions
- List recurring rules
- Toggle enable/disable
- Button: + Add recurring

---

# INVESTING

## 7) Invest (Main)
### 7.1 Invest Dashboard
**Header**
- Title: Invest
- Search asset

**Card: Portfolio Summary**
- Total value
- Unrealized P/L
- Realized P/L

**Section: Allocation**
- Pie chart (asset class / top holdings)

**Section: Holdings List**
- Asset name + ticker
- Units
- Avg buy
- Current price
- P/L

**Button**
- + Buy / Sell

### 7.2 Holdings Detail
- Asset header: name, ticker
- Current price + daily change
- Chart mini (optional)
- Holdings summary:
  - Units
  - Avg buy
  - Market value
  - Unrealized P/L
- Tabs:
  - Transactions
  - Performance
  - Notes

### 7.3 Add Investment Transaction
- Type: Buy | Sell | Dividend | Fee | Deposit | Withdraw
- Asset selector (ticker)
- Units
- Price per unit
- Total (auto-calc)
- Fee
- Date
- Account source/destination
- Note
- Button: Save

---

## 8) Watchlist
### 8.1 Watchlist Screen
- Search bar
- List watchlist assets:
  - Ticker
  - Price
  - Daily change
- Swipe actions:
  - Remove
  - Alert

### 8.2 Price Alert Setup
- Asset
- Condition: > target / < target
- Target price
- Notification channel
- Button: Save

---

# REPORTS

## 9) Reports (Finance)
### 9.1 Report Overview
- Date range selector
- Cards:
  - Total income
  - Total expense
  - Cashflow

**Charts**
- Expense by category (pie)
- Trend expense (line)

**Table**
- Top spending list

### 9.2 Report Detail
- Filter: account/category/tag
- Export button (CSV/XLS/PDF)

---

## 10) Reports (Net Worth)
### 10.1 Net Worth Screen
- Net worth chart (trend per bulan)
- Asset breakdown:
  - Cash/Bank
  - Investment
- Liabilities breakdown:
  - Debt

---

# SETTINGS

## 11) Settings
- Profile
- Currency & format
- Categories management
- Accounts management
- Notification settings
- Security: PIN/Fingerprint
- Backup & restore
- Export data
- About

---

# BONUS: UI Pattern yang Lebih Bagus (Opsional)
## A) Quick Add Bottom Sheet
Saat tekan tombol **+**, muncul bottom sheet:
- Expense
- Income
- Transfer
- Buy/Sell

## B) Unified Activity Feed
Di Home, transaksi finance dan investasi digabung:
- Expense: “Food -50.000”
- Buy: “BBCA buy 10 lot”

## C) Smart Defaults
- Default account terakhir
- Default kategori terakhir
- Auto isi tanggal sekarang

---

# Catatan Implementasi (Supaya UX enak)
- Semua input amount pakai numeric keypad
- Gunakan “chip” untuk tag
- Validasi: amount wajib > 0
- Transfer tidak boleh from = to
- Buy/Sell wajib ada asset + units

