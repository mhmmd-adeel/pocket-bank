import { createContext, useEffect, useMemo, useState } from "react";

export const TransactionContext = createContext();

const LOCAL_STORAGE_KEY = "pocket_bank_transactions";

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [authLoading] = useState(false);

  // Load from localStorage OR set mock opening balance
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);

    if (stored) {
      setTransactions(JSON.parse(stored));
    } else {
      setTransactions([
        {
          id: 1,
          title: "Opening Balance",
          amount: 12500,
          type: "income",
          date: "2025-01-01",
        },
      ]);
    }
  }, []);

  // Persist
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Derived values
  const income = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + Number(t.amount), 0),
    [transactions]
  );

  const expense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + Number(t.amount), 0),
    [transactions]
  );

  const balance = income - expense;

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { id: Date.now(), ...transaction },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        income,
        expense,
        balance,
        authLoading,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
