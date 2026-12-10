
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Wallet,
  FolderKanban,
  ClipboardCheck,
  Building2,
  CalendarCheck,
  BriefcaseBusiness,
  FileText,
  MessageSquare,
  Settings,
  ChevronDown,
  ShieldCheck,
  Clock3,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard },
    ],
  },
  {
    title: "HRMS & PAYROLL",
    items: [
      { name: "Employees", path: "/hrms/employees", icon: Users },
      { name: "Departments", path: "/hrms/departments", icon: Building2 },
      { name: "Attendance", path: "/hrms/attendance", icon: CalendarCheck },
      { name: "Leave Management", path: "/hrms/leaves", icon: CalendarCheck },
      { name: "Payroll", path: "/hrms/payroll", icon: Wallet },
    ],
  },
  {
    title: "PROJECT MANAGEMENT",
    items: [
      { name: "Projects", path: "/projects", icon: FolderKanban },
      { name: "Tasks", path: "/tasks", icon: ClipboardCheck },
      { name: "Timesheets", path: "/timesheets", icon: Clock3 },
    ],
  },
  {
    title: "SAFETY MANAGEMENT",
    items: [
      { name: "Safety Meetings", path: "/safety/meetings", icon: ShieldCheck },
      { name: "LOA Management", path: "/safety/loa", icon: FileText },
      { name: "Site Attendance", path: "/safety/attendance", icon: CalendarCheck },
    ],
  },
  {
    title: "ERP MANAGEMENT",
    items: [
      { name: "Dormitory", path: "/erp/dormitory", icon: Building2 },
      { name: "Suppliers", path: "/erp/suppliers", icon: BriefcaseBusiness },
      { name: "FSM Budget", path: "/erp/fsm", icon: Wallet },
    ],
  },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen bg-[#661646] text-white flex flex-col shrink-0">
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center font-bold text-lg">
          E
        </div>
        <div className="ml-3">
          <h1 className="font-bold text-lg">Enterprise</h1>
          <p className="text-xs text-slate-400">Management Suite</p>
        </div>
      </div>

      <div className="px-4 py-5 border-b border-white/10">
        <button className="w-full flex items-center justify-between bg-white/5 hover:bg-white/10 rounded-lg p-3">
          <div className="text-left">
            <p className="text-xs text-slate-400">CURRENT COMPANY</p>
            <p className="text-sm font-semibold mt-1">CHC Enterprise</p>
          </div>
          <ChevronDown size={16} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="text-[10px] tracking-widest font-semibold text-slate-500 px-3 mb-3">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                        isActive
                          ? "bg-blue-600 text-white shadow-lg"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={17} />
                    <span>{item.name}</span>


                    
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          className="flex items-center gap-3 p-3 text-sm text-slate-300 hover:bg-white/10 rounded-lg"
        >
          <Settings size={17} />
          Settings
        </NavLink>

        <div className="flex items-center gap-3 p-3">
          <MessageSquare size={17} className="text-slate-400" />
          <span className="text-sm text-slate-300">Help & Support</span>
        </div>
      </div>
    </aside>
  );
}
