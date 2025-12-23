import { useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";

const Dashboard = () => {
  const { balance, income, expense } = useContext(TransactionContext);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-xl shadow">
        <p className="text-sm text-gray-500">Current Balance</p>
        <h2 className="text-3xl font-bold">${balance.toLocaleString()}</h2>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <p className="text-sm text-gray-500">Income</p>
        <p className="text-xl text-green-600 font-semibold">
          +${income.toLocaleString()}
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <p className="text-sm text-gray-500">Expenses</p>
        <p className="text-xl text-red-500 font-semibold">
          -${expense.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
