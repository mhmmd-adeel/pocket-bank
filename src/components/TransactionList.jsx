import { useContext, useState } from "react";
import { TransactionContext } from "../context/TransactionContext";
import { toast } from "react-toastify";


export default function TransactionList() {
  const { transactions, deleteTransaction } = useContext(TransactionContext);
  const [filter, setFilter] = useState("all"); // all | income | expense

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === "all") return true;
    return tx.type === filter;
  });

  const formatCurrency = (amount) =>
    amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <h2 className="text-lg font-semibold">Transactions</h2>

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-3 md:mt-0">
          {["all", "income", "expense"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 rounded text-sm capitalize border
                ${
                  filter === type
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-700"
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="text-gray-500 text-sm">No transactions found.</p>
      ) : (
        <div className="space-y-3">
          {filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg p-3"
            >
              {/* Left info */}
              <div>
                <p className="font-medium">{tx.title}</p>
                <p className="text-sm text-gray-500">{tx.date}</p>
              </div>

              {/* Amount & type */}
              <div className="flex items-center gap-4 mt-2 md:mt-0">
                <span
                  className={`font-semibold ${
                    tx.type === "income"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {tx.type === "income" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </span>

                <button
                  onClick={() => {
                  deleteTransaction(tx.id);
                  toast.info("Transaction deleted");
                }}
                  className="text-gray-400 hover:text-red-500"
                  title="Delete transaction"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
