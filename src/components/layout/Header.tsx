
import {
  Bell,
  Search,
  Menu,
  ChevronDown,
  LogOut,
  Building2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {

  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const selectedCompany = useAuthStore(
    (state) => state.selectedCompany
  );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="min-h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">

      {/* Left Section */}
      <div className="flex items-center gap-4">

        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Enterprise Workspace
          </h2>

          <p className="text-xs text-slate-500">
            Welcome to your management portal
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* Search */}
        <button className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-500">
          <Search size={16} />
          Search anything...
          <span className="text-xs ml-4">Ctrl K</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
          <Bell size={21} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Company Selection */}
        <button
          onClick={() => navigate("/select-company")}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Building2 size={18} />
          <span className="hidden md:inline">
            {selectedCompany?.name || "Select Company"}
          </span>
          <ChevronDown size={15} />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 border-l pl-4 border-slate-200">

          <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
            {user?.name?.charAt(0).toUpperCase() || "A"}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {user?.name || "Admin User"}
            </p>

            <p className="text-xs text-slate-500">
              {user?.role || "Super Admin"}
            </p>
          </div>

          <ChevronDown size={15} className="text-slate-400" />

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} />

          <span className="hidden sm:inline">
            Logout
          </span>
        </button>

      </div>

    </header>
  );
}
