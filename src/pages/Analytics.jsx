import React from "react";
import {
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Plus,
} from "lucide-react";

const customers = [
  {
    name: "John Deo",
    email: "johndoe2211@gmail.com",
    phone: "+33757005467",
    gender: "Male",
  },
  {
    name: "Shelby Goode",
    email: "shelbygoode481@gmail.com",
    phone: "+33757005467",
    gender: "Female",
  },
  {
    name: "Robert Bacins",
    email: "robertbacins4182@com",
    phone: "+33757005467",
    gender: "Male",
  },
  {
    name: "John Carilo",
    email: "john.carilo182@com",
    phone: "+33757805467",
    gender: "Male",
  },
  {
    name: "Adriene Watson",
    email: "adrienewatson82@com",
    phone: "+83757305467",
    gender: "Female",
  },
  {
    name: "Jhon Deo",
    email: "jhondeo24823@com",
    phone: "+63475700546",
    gender: "Male",
  },
  {
    name: "Mark Ruffalo",
    email: "markruffalo3735@com",
    phone: "+33757005467",
    gender: "Male",
  },
  {
    name: "Bethany Jackson",
    email: "bethanyjackson5@com",
    phone: "+33757005467",
    gender: "Female",
  },
  {
    name: "Christine Huston",
    email: "christinehuston4@com",
    phone: "+33757005467",
    gender: "Male",
  },
  {
    name: "Anne Jacob",
    email: "annejacob2@ummoh.com",
    phone: "+33757005467",
    gender: "Male",
  },
  {
    name: "James Mullican",
    email: "jamesmullican5346@com",
    phone: "+33757005467",
    gender: "Male",
  },
];

const Analytics = () => {
  return (
    <div className="bg-[#f6f7fb] min-h-screen p-6 ml-[280px]">
      <div className="grid lg:grid-cols-4 gap-6">

        {/* LEFT */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Customer List
            </h2>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg flex items-center gap-2">
              <Plus size={16} />
              Add Customer
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="text-left text-gray-500 text-sm border-b">
                <tr>
                  <th className="p-4">Name</th>
                  <th>Email</th>
                  <th>Phone number</th>
                  <th>Gender</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {customers.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={`https://i.pravatar.cc/40?img=${index + 1}`}
                        alt=""
                        className="w-9 h-9 rounded-full"
                      />
                      <span>{item.name}</span>
                    </td>

                    <td>{item.email}</td>

                    <td>{item.phone}</td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          item.gender === "Male"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-orange-100 text-orange-500"
                        }`}
                      >
                        {item.gender}
                      </span>
                    </td>

                    <td>
                      <button>
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-5">

          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <img
              src="https://i.pravatar.cc/120?img=12"
              alt=""
              className="w-20 h-20 rounded-full mx-auto"
            />

            <h3 className="font-semibold mt-4 text-lg">
              John Deo
            </h3>

            <p className="text-gray-500 text-sm">
              UI/UX Designer
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-5">
              Contact Info
            </h3>

            <div className="space-y-4 text-gray-600">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>kajope5182@ummoh.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>33757005467</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>2239 Hog Camp Road Schaumburg</span>
              </div>

            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-4">
              Performance
            </h3>

            <div className="h-40 flex justify-between items-end gap-3">
              {[50, 90, 70, 110, 80, 120].map((h, i) => (
                <div
                  key={i}
                  className="bg-orange-300 rounded-md w-5"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white rounded-xl p-5 text-center shadow-sm">
              <div className="w-20 h-20 mx-auto rounded-full border-[8px] border-yellow-400 flex items-center justify-center">
                70%
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 text-center shadow-sm">
              <div className="w-20 h-20 mx-auto rounded-full border-[8px] border-blue-500 flex items-center justify-center">
                60%
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Analytics;