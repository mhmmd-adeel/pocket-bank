import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { TransactionProvider, TransactionContext } from "./context/TransactionContext";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Loader from "./components/Loader";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <TransactionProvider>
      <ToastContainer position="top-center" autoClose={3000} pauseOnHover
      theme="colored"/>
      <Router>
        <MainApp />
      </Router>
    </TransactionProvider>
  );
};

const MainApp = () => {
  const { authLoading } = useContext(TransactionContext);

  // 🔥 Loader check
  if (authLoading) {
    return <Loader />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-100">
            <div className="max-w-6xl mx-auto p-4 md:p-8 ">
              
             <h1 className="text-2xl md:text-3xl font-bold mb-6 mt-5 text-center md:text-left">
                Pocket Bank Dashboard
              </h1>


              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Dashboard first */}
                <div className="md:col-span-3 order-1">
                  <Dashboard />
                </div>

                {/* Form */}
                <div className="md:col-span-1 order-2 md:order-3">
                  <TransactionForm />
                </div>

                {/* List */}
                <div className="md:col-span-2 order-3 md:order-2">
                  <TransactionList />
                </div>

              </div>
            </div>
          </div>
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};


export default App;
