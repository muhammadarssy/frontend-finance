export const EXPENSE_CATEGORIES = [
  { id: "food", name: "Food & Dining", icon: "🍽️" },
  { id: "transport", name: "Transportation", icon: "🚗" },
  { id: "shopping", name: "Shopping", icon: "🛍️" },
  { id: "bills", name: "Bills & Utilities", icon: "💡" },
  { id: "entertainment", name: "Entertainment", icon: "🎬" },
  { id: "health", name: "Health & Fitness", icon: "💊" },
  { id: "education", name: "Education", icon: "📚" },
  { id: "other", name: "Other", icon: "📦" },
] as const;

export const INCOME_CATEGORIES = [
  { id: "salary", name: "Salary", icon: "💼" },
  { id: "freelance", name: "Freelance", icon: "💻" },
  { id: "investment", name: "Investment Returns", icon: "📈" },
  { id: "gift", name: "Gift", icon: "🎁" },
  { id: "other", name: "Other", icon: "📦" },
] as const;

export type ExpenseCategoryId = (typeof EXPENSE_CATEGORIES)[number]["id"];
export type IncomeCategoryId = (typeof INCOME_CATEGORIES)[number]["id"];
