// Default accounts for the Hisab section (Phase 1).
// On first open, these 9 accounts are seeded. The owner can later add/remove/edit.

export const DEFAULT_ACCOUNTS = [
  { name: "Cash on hand", name_urdu: "نقد", kind: "cash", role: "asset", color: "#0f172a", sort_order: 1, is_default: true, starting_balance: 0 },
  { name: "Alburaq", name_urdu: "البراق", kind: "shop", role: "asset", color: "#10b981", sort_order: 2, is_default: true, starting_balance: 0 },
  { name: "Given Loan", name_urdu: "دیا قرض", kind: "loan_out", role: "asset", color: "#3b82f6", sort_order: 3, is_default: true, starting_balance: 0 },
  { name: "Financial Accounts", name_urdu: "مالی اکاؤنٹس", kind: "finance", role: "asset", color: "#8b5cf6", sort_order: 4, is_default: true, starting_balance: 0, note: "Easypaisa, JazzCash, Banks" },
  { name: "Saving", name_urdu: "بچت", kind: "saving", role: "asset", color: "#f59e0b", sort_order: 5, is_default: true, starting_balance: 0, note: "Home Drawer" },
  { name: "Unknown", name_urdu: " نامعلوم", kind: "unknown", role: "asset", color: "#94a3b8", sort_order: 6, is_default: true, starting_balance: 0, note: "Pending faisla" },
  { name: "Hold Products", name_urdu: "ہولڈ مصنوعات", kind: "hold", role: "asset", color: "#f43f5e", sort_order: 7, is_default: true, starting_balance: 0, note: "Convertible to cash" },
  { name: "Amanats", name_urdu: "امانات", kind: "amanat", role: "liability", color: "#06b6d4", sort_order: 8, is_default: true, starting_balance: 0 },
  { name: "Taken Loans", name_urdu: "لیے قرض", kind: "loan_in", role: "liability", color: "#ef4444", sort_order: 9, is_default: true, starting_balance: 0 },
];

export const SAVINGS_POTENTIAL_OPTIONS = [
  { value: "100", label: "100% bacha sakte", labelUrdu: "100% بچ سکتے", color: "#ef4444", desc: "Fazool kharch — fully controllable" },
  { value: "50", label: "50% bacha sakte", labelUrdu: "50% بچ سکتے", color: "#f59e0b", desc: "Partly controllable" },
  { value: "0", label: "Nahi bacha sakte", labelUrdu: "نہیں بچ سکتے", color: "#10b981", desc: "Essential / not controllable" },
];

export const DEFAULT_PROFIT_PERCENT_KEY = "hisab_default_profit_percent";
export const DEFAULT_PROFIT_PERCENT = 25;

export const getDefaultProfitPercent = () => {
  try {
    const v = Number(localStorage.getItem(DEFAULT_PROFIT_PERCENT_KEY));
    return isNaN(v) || v < 0 || v > 100 ? DEFAULT_PROFIT_PERCENT : v;
  } catch {
    return DEFAULT_PROFIT_PERCENT;
  }
};

export const setDefaultProfitPercent = (v) => {
  try { localStorage.setItem(DEFAULT_PROFIT_PERCENT_KEY, String(v)); } catch {}
};

// Compute the live balance for a single account from transactions.
// income  -> to_account += amount
// expense -> from_account -= amount
// transfer-> from_account -= amount, to_account += amount
export const computeAccountBalance = (account, transactions) => {
  let bal = Number(account.starting_balance) || 0;
  for (const tx of transactions) {
    const amt = Number(tx.amount) || 0;
    if (tx.type === "income" && tx.to_account_id === account.id) bal += amt;
    else if (tx.type === "expense" && tx.from_account_id === account.id) bal -= amt;
    else if (tx.type === "transfer") {
      if (tx.from_account_id === account.id) bal -= amt;
      if (tx.to_account_id === account.id) bal += amt;
    }
  }
  return bal;
};

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const formatRs = (n) => "Rs " + Math.round(n).toLocaleString();

// Quick-expense category chips (Roman Urdu labels). savings = default savings_potential.
export const EXPENSE_CATEGORIES = [
  { label: "Chai", labelUr: "چائے", savings: "100" },
  { label: "Khana", labelUr: "کھانا", savings: "50" },
  { label: "Transport", labelUr: "سفر", savings: "0" },
  { label: "Rent", labelUr: "کرایہ", savings: "0" },
  { label: "Bills", labelUr: "بل", savings: "0" },
  { label: "Fazool", labelUr: "فضول", savings: "100" },
  { label: "Mazdoori", labelUr: "مزدوری", savings: "0" },
  { label: "Khareedari", labelUr: "خریداری", savings: "50" },
  { label: "Dawai", labelUr: "دوائی", savings: "0" },
  { label: "Other", labelUr: "دیگر", savings: "0" },
];