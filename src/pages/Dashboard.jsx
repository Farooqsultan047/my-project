// Dashboard.jsx
import React, { useState } from "react";

const Dashboard = () => {
  // State for stats
  const [stats] = useState({
    saveProducts: 178,
    stockProducts: 20,
    salesProducts: 190,
    jobApplications: 12,
  });

  // Recent Orders Data
  const recentOrders = [
    {
      id: 1,
      trackingNo: "4D7E364",
      productName: "Camera Lens",
      price: "$279",
      totalOrder: 315,
      totalAmount: "$1,460,660",
    },
    {
      id: 2,
      trackingNo: "4B7E368",
      productName: "Black Sleep Device",
      price: "$14",
      totalOrder: 53,
      totalAmount: "$740,680",
    },
    {
      id: 3,
      trackingNo: "4D7E412",
      productName: "Anger ON",
      price: "$21",
      totalOrder: 78,
      totalAmount: "$1,460,676",
    },
    {
      id: 4,
      trackingNo: "4D7E421",
      productName: "EAU DE Portion",
      price: "$32",
      totalOrder: 94,
      totalAmount: "$1,460,983",
    },
  ];

  // Top Selling Products
  const topProducts = [
    {
      id: 1,
      name: "NIKE Shoes Black Pattern",
      price: "$87",
    },
    {
      id: 2,
      name: "iPhone 12",
      price: "$987",
    },
  ];

  return (
   <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8 ml-[280px]">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 md:mb-8 tracking-tight">
          Dashboard
        </h1>

        {/* Stats Grid - Exactly as shown in image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Save Products</p>
                <p className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
                  {stats.saveProducts}+
                </p>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Stock Products</p>
                <p className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
                  {stats.stockProducts}+
                </p>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Sales Products</p>
                <p className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
                  {stats.salesProducts}+
                </p>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">Job Application</p>
                <p className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
                  {stats.jobApplications}+
                </p>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Reports Section - Exactly as shown */}
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80 mb-6 md:mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">Sales</span>
                <span className="text-2xl font-bold text-slate-800">2,678</span>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">Analytics</span>
              </div>
              <div className="flex gap-3 mt-2">
                <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Sale</span>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">Distribute</span>
                <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full">Return</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders Table - Exactly as shown */}
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80 mb-6 md:mb-8 overflow-hidden">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-2 text-slate-600 font-medium">Tracking No</th>
                  <th className="text-left py-3 px-2 text-slate-600 font-medium">Product Name</th>
                  <th className="text-left py-3 px-2 text-slate-600 font-medium">Price</th>
                  <th className="text-left py-3 px-2 text-slate-600 font-medium">Total Order</th>
                  <th className="text-left py-3 px-2 text-slate-600 font-medium">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100">
                    <td className="py-3 px-2 font-mono text-xs text-slate-700">{order.trackingNo}</td>
                    <td className="py-3 px-2 text-slate-700">{order.productName}</td>
                    <td className="py-3 px-2 font-medium text-slate-700">{order.price}</td>
                    <td className="py-3 px-2 text-slate-700">{order.totalOrder}</td>
                    <td className="py-3 px-2 font-medium text-slate-700">{order.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Products - Exactly as shown */}
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-slate-200/80">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Top selling Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topProducts.map((product) => (
              <div key={product.id} className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                <span className="font-medium text-slate-700">{product.name}</span>
                <span className="text-lg font-bold text-blue-600">{product.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;