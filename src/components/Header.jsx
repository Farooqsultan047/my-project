import { Menu, Bell, Search } from "lucide-react";

function Header({ title, setSidebarOpen }) {
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      
      {/* Left Side */}
      <div className="flex items-center gap-4">
        
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800">
          {title}
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        
        {/* Search */}
        <div className="hidden md:flex items-center border rounded-lg px-3 py-2">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="outline-none ml-2"
          />
        </div>

        {/* Notification */}
        <button className="relative">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <div className="hidden md:block">
            <h3 className="font-semibold">Malik Farooq</h3>
            <p className="text-sm text-gray-500">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;