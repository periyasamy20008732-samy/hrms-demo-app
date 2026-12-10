
import {
  Users,
  Wallet,
  FolderKanban,
  ShieldCheck,
  TrendingUp,
//   ArrowUpRight,
//   Clock3,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const stats = [
  {
    title: "Total Employees",
    value: "1,248",
    change: "+12.5%",
    icon: Users,
    color: "blue",
  },
  {
    title: "Monthly Payroll",
    value: "$284,500",
    change: "+8.2%",
    icon: Wallet,
    color: "green",
  },
  {
    title: "Active Projects",
    value: "36",
    change: "+4.3%",
    icon: FolderKanban,
    color: "purple",
  },
  {
    title: "Safety Compliance",
    value: "96.8%",
    change: "+2.4%",
    icon: ShieldCheck,
    color: "orange",
  },
];

const chartData = [
  { month: "Jan", employees: 850, projects: 15 },
  { month: "Feb", employees: 900, projects: 18 },
  { month: "Mar", employees: 920, projects: 21 },
  { month: "Apr", employees: 980, projects: 23 },
  { month: "May", employees: 1050, projects: 27 },
  { month: "Jun", employees: 1100, projects: 29 },
  { month: "Jul", employees: 1248, projects: 36 },
];

const activities = [
  {
    title: "New employee registered",
    description: "John Smith joined the Engineering department",
    time: "10 minutes ago",
    color: "bg-blue-500",
  },
  {
    title: "Project task completed",
    description: "Construction Phase 1 milestone completed",
    time: "35 minutes ago",
    color: "bg-green-500",
  },
  {
    title: "Safety meeting scheduled",
    description: "TBM meeting scheduled for tomorrow",
    time: "1 hour ago",
    color: "bg-orange-500",
  },
  {
    title: "Payroll approval pending",
    description: "December payroll requires approval",
    time: "2 hours ago",
    color: "bg-purple-500",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-7">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your enterprise operations and performance.
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium">
          Download Report
        </button>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          const colors: Record<string, string> = {
            blue: "bg-blue-50 text-blue-600",
            green: "bg-green-50 text-green-600",
            purple: "bg-purple-50 text-purple-600",
            orange: "bg-orange-50 text-orange-600",
          };

          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <h2 className="text-2xl font-bold text-slate-800 mt-3">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${colors[stat.color]}`}>
                  <Icon size={22} />
                </div>
              </div>

              <div className="flex items-center gap-1 mt-4 text-sm text-green-600">
                <TrendingUp size={15} />
                <span>{stat.change}</span>
                <span className="text-slate-400 ml-1">
                  vs last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">
                Enterprise Growth
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Employee growth over time
              </p>
            </div>

            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm">
              <option>Last 7 months</option>
              <option>This year</option>
            </select>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="employeeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="employees"
                  stroke="#2563eb"
                  fill="url(#employeeGradient)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-semibold text-slate-800">
            Quick Overview
          </h3>

          <div className="space-y-6 mt-7">
            {[
              ["HRMS", "1,248 Employees", "85%"],
              ["Projects", "36 Active Projects", "72%"],
              ["Safety", "96.8% Compliance", "96.8%"],
              ["Timesheets", "89% Submitted", "89%"],
            ].map(([title, description, percentage]) => (
              <div key={title}>
                <div className="flex justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {description}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {percentage}
                  </span>
                </div>

                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Activities */}

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="font-semibold text-slate-800">
              Recent Activities
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Latest enterprise updates
            </p>
          </div>

          <button className="text-sm text-blue-600 font-medium">
            View all
          </button>
        </div>

        <div className="space-y-5">
          {activities.map((activity) => (
            <div key={activity.title} className="flex gap-4">
              <div className={`w-2 h-2 rounded-full mt-2 ${activity.color}`} />

              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  {activity.title}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {activity.description}
                </p>
              </div>

              <span className="text-xs text-slate-400 whitespace-nowrap">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
