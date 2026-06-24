import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <div className="flex">
      <Sidebar />
     
      {/* Page content yahan render hoga */}
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;