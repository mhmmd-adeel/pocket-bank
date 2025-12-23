import React, { useContext, useState } from "react";
import { TransactionContext } from "../context/TransactionContext";
import { toast } from "react-toastify";


const TransactionForm = () => {
  const { addTransaction, balance } = useContext(TransactionContext);

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("expense");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAmountChange = (value) => {
    setAmount(value);

    if (value <= 0) {
      setError("Amount must be greater than 0");
    } else if (type === "expense" && value > balance) {
      setError("Insufficient funds");
    } else {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recipient || !amount || !date || error) return;

    setLoading(true);

   setTimeout(() => {
  addTransaction({
    title:
      type === "income"
        ? recipient
        : `Transfer to ${recipient}`,
    amount: Number(amount),
    type,
    date,
  });

  toast.success(
    type === "income"
      ? "Income added successfully"
      : "Money transferred successfully"
  );

  setRecipient("");
  setAmount("");
  setDate("");
  setLoading(false);
}, 1500);

  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Recipient / Source"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => handleAmountChange(Number(e.target.value))}
          className="border px-3 py-2 rounded"
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setError("");
          }}
          className="border px-3 py-2 rounded"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          disabled={loading || !!error}
          className={`py-2 rounded font-medium ${
            loading || error
              ? "bg-gray-300"
              : "bg-gray-900 text-white"
          }`}
        >
          {loading ? "Processing..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
