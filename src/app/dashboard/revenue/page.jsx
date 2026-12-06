import React from "react";

const RevenuePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <h1 className="text-2xl sm:text-3xl font-bold">Revenue</h1>
          <p className="text-indigo-100 mt-2">
            Track your earnings and revenue performance.
          </p>
        </div>

        {/* Revenue Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <h2 className="text-3xl font-bold text-indigo-600 mt-3">$12,450</h2>
            <p className="text-sm text-green-600 mt-2">
              +12.5% from last month
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <p className="text-sm text-gray-500">This Month</p>
            <h2 className="text-3xl font-bold text-purple-600 mt-3">$2,450</h2>
            <p className="text-sm text-green-600 mt-2">+8.2% from last month</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <p className="text-sm text-gray-500">Pending Revenue</p>
            <h2 className="text-3xl font-bold text-orange-500 mt-3">$850</h2>
            <p className="text-sm text-gray-500 mt-2">Awaiting payment</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <p className="text-sm text-gray-500">Total Transactions</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-3">156</h2>
            <p className="text-sm text-gray-500 mt-2">All time transactions</p>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Revenue Overview
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Monthly revenue performance
              </p>
            </div>

            <select className="select select-bordered w-full sm:w-40">
              <option>Last 7 Months</option>
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
            </select>
          </div>

          <div className="h-64 flex items-end justify-around gap-3 sm:gap-6 border-b border-l border-gray-200 px-2">
            {[
              { month: "Jan", height: "40%" },
              { month: "Feb", height: "65%" },
              { month: "Mar", height: "50%" },
              { month: "Apr", height: "80%" },
              { month: "May", height: "60%" },
              { month: "Jun", height: "90%" },
              { month: "Jul", height: "75%" },
            ].map((item) => (
              <div
                key={item.month}
                className="flex flex-col items-center justify-end h-full flex-1 gap-2"
              >
                <div
                  className="w-full max-w-12 bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-lg"
                  style={{ height: item.height }}
                ></div>
                <span className="text-xs sm:text-sm text-gray-500">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Recent Transactions
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Your latest revenue activities
              </p>
            </div>

            <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Source</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {[
                  {
                    id: "#TRX-001",
                    date: "Dec 06, 2026",
                    source: "Blog Subscription",
                    amount: "$250",
                    status: "Completed",
                  },
                  {
                    id: "#TRX-002",
                    date: "Dec 05, 2026",
                    source: "Advertisement",
                    amount: "$180",
                    status: "Completed",
                  },
                  {
                    id: "#TRX-003",
                    date: "Dec 04, 2026",
                    source: "Premium Content",
                    amount: "$120",
                    status: "Pending",
                  },
                  {
                    id: "#TRX-004",
                    date: "Dec 03, 2026",
                    source: "Blog Subscription",
                    amount: "$300",
                    status: "Completed",
                  },
                  {
                    id: "#TRX-005",
                    date: "Dec 02, 2026",
                    source: "Advertisement",
                    amount: "$150",
                    status: "Pending",
                  },
                ].map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="font-medium">{transaction.id}</td>
                    <td>{transaction.date}</td>
                    <td>{transaction.source}</td>
                    <td className="font-semibold">{transaction.amount}</td>
                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          transaction.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenuePage;
