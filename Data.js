import { createContext, useContext, useRef, useState } from 'react';

const sampleTransactions = [
  { id: '1', description: 'Allowance', amountInCents: 5000, type: 'Income' },
  { id: '2', description: 'Lunch', amountInCents: 800, type: 'Expense' },
];

const TransactionContext = createContext(null);

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(sampleTransactions);
  const nextId = useRef(sampleTransactions.length + 1);

  const addTransaction = (description, amountInCents, type) => {
    const id = String(nextId.current);
    nextId.current += 1;
    setTransactions((current) => [...current, { id, description, amountInCents, type }]);
  };

  const editTransaction = (id, description, amountInCents, type) => {
    setTransactions((current) =>
      current.map((item) => (item.id === id ? { ...item, description, amountInCents, type } : item))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((current) => current.filter((item) => item.id !== id));
  };

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, editTransaction, deleteTransaction }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const data = useContext(TransactionContext);
  if (!data) {
    throw new Error('Transaction screens must be inside TransactionProvider.');
  }
  return data;
}

export function formatAmount(amountInCents) {
  const sign = amountInCents < 0 ? '-' : '';
  return `${sign}$${(Math.abs(amountInCents) / 100).toFixed(2)}`;
}
