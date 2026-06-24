// function MainContent() {
//   return (
//     <main className="p-4 md:p-6 lg:p-8 bg-gray-100 min-h-screen">
      
//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        
//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500">Total Users</h3>
//           <p className="text-3xl font-bold mt-2">1,250</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500">Revenue</h3>
//           <p className="text-3xl font-bold mt-2">$12,500</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500">Orders</h3>
//           <p className="text-3xl font-bold mt-2">320</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h3 className="text-gray-500">Products</h3>
//           <p className="text-3xl font-bold mt-2">85</p>
//         </div>

//       </div>

//       {/* Charts Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

//         <div className="bg-white rounded-xl shadow p-6">
//           <h2 className="text-xl font-semibold mb-4">
//             Sales Overview
//           </h2>

//           <div className="h-64 flex items-center justify-center bg-gray-100 rounded">
//             Chart Area
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow p-6">
//           <h2 className="text-xl font-semibold mb-4">
//             User Activity
//           </h2>

//           <div className="h-64 flex items-center justify-center bg-gray-100 rounded">
//             Activity Chart
//           </div>
//         </div>

//       </div>

//       {/* Recent Orders */}
//       <div className="bg-white rounded-xl shadow mt-8 p-6 overflow-x-auto">
        
//         <h2 className="text-xl font-semibold mb-4">
//           Recent Orders
//         </h2>

//         <table className="w-full min-w-[600px]">
//           <thead>
//             <tr className="border-b">
//               <th className="text-left py-3">Order ID</th>
//               <th className="text-left py-3">Customer</th>
//               <th className="text-left py-3">Amount</th>
//               <th className="text-left py-3">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             <tr className="border-b">
//               <td className="py-3">#1001</td>
//               <td>Ali</td>
//               <td>$120</td>
//               <td className="text-green-600">Completed</td>
//             </tr>

//             <tr className="border-b">
//               <td className="py-3">#1002</td>
//               <td>Ahmed</td>
//               <td>$250</td>
//               <td className="text-yellow-600">Pending</td>
//             </tr>

//             <tr>
//               <td className="py-3">#1003</td>
//               <td>Usman</td>
//               <td>$300</td>
//               <td className="text-red-600">Cancelled</td>
//             </tr>
//           </tbody>
//         </table>

//       </div>

//     </main>
//   );
// }

// export default MainContent;