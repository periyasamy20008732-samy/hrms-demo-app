
import { useEffect, useState } from "react";
import { useAuthStore } from "../../stores/authStore";
import {
  Users,
  Wallet,
  FolderKanban,
  ShieldCheck,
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

import api from "../../api/axios";

// Interfaces
interface Company {
  id: number;
  name: string;
  employees_count: number;
}

interface DashboardResponse {
  status: boolean;
  data: {
    user: {
      id: number;
      name: string;
      role: string;
      company_id: number | null;
    };
    companies: Company[];
    selected_company: Company | null;
    total_companies: number;
    total_employees: number;
  };
}

export default function Dashboard() {

  // States
  const [companies, setCompanies] = useState<Company[]>([]);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const selectedCompany = useAuthStore(
  (state) => state.selectedCompany
);
  // Fetch dashboard data for the currently selected company.
  const fetchDashboard = async (companyId?: number) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<DashboardResponse>("/dashboard", {
        params: companyId ? { company_id: companyId } : {},
      });

      const result = response.data.data;

      setCompanies(result.companies ?? []);
      setTotalEmployees(result.total_employees ?? 0);
      setTotalCompanies(result.total_companies ?? 0);
      setUserName(result.user?.name ?? "");
      setUserRole(result.user?.role ?? "");
    } catch (requestError) {
      console.error(requestError);
      setError("Unable to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchDashboard(selectedCompany?.id);
  }, [selectedCompany?.id]);

  // Dynamic Statistics
  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees.toLocaleString(),
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Companies",
      value: totalCompanies.toString(),
      icon: FolderKanban,
      color: "purple",
    },
    {
      title: "Monthly Payroll",
      value: "--",
      icon: Wallet,
      color: "green",
    },
    {
      title: "Safety Compliance",
      value: "--",
      icon: ShieldCheck,
      color: "orange",
    },
  ];

  // Company Employee Chart
  const chartData = companies.map((company) => ({
    month: company.name,
    employees: company.employees_count,
  }));

  // Loading
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-slate-500">Loading dashboard...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-5 rounded-xl">
        {error}
        <button
          onClick={() => void fetchDashboard(selectedCompany?.id)}
          className="ml-3 underline font-medium"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Welcome, {userName}! Monitor your HRMS performance.
          </p>

          <p className="text-xs text-blue-600 mt-1 font-medium">
            Role: {userRole.toUpperCase()}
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
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="text-2xl font-bold text-slate-800 mt-3">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${colors[stat.color]}`}>
                  <Icon size={22} />
                </div>

              </div>

              <p className="text-xs text-slate-400 mt-4">
                Current database records
              </p>

            </div>
          );
        })}

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Company Employee Chart */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-5">

          <div className="mb-6">
            <h3 className="font-semibold text-slate-800">
              Company Employee Overview
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Employee count by company
            </p>
          </div>

          <div className="h-72">

            {chartData.length > 0 ? (

              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>

                  <defs>
                    <linearGradient
                      id="employeeGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#2563eb"
                        stopOpacity={0.25}
                      />

                      <stop
                        offset="95%"
                        stopColor="#2563eb"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />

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

            ) : (
              <div className="flex justify-center items-center h-full text-slate-400">
                No company data available
              </div>
            )}

          </div>
        </div>

        {/* Quick Overview */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">

          <h3 className="font-semibold text-slate-800">
            Quick Overview
          </h3>

          <div className="space-y-6 mt-7">

            {[
              {
                title: "HRMS",
                description: `${totalEmployees} Employees`,
                percentage: totalEmployees > 0 ? "100%" : "0%",
                width: totalEmployees > 0 ? "100%" : "0%",
              },
              {
                title: "Companies",
                description: `${totalCompanies} Companies`,
                percentage: totalCompanies > 0 ? "100%" : "0%",
                width: totalCompanies > 0 ? "100%" : "0%",
              },
            ].map((item) => (

              <div key={item.title}>

                <div className="flex justify-between mb-2">

                  <div>
                    <p className="text-sm font-medium">
                      {item.title}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <span className="text-sm font-semibold">
                    {item.percentage}
                  </span>

                </div>

                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: item.width }}
                  />

                </div>

              </div>

            ))}

          </div>
        </div>

      </div>

      {/* Company Details */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">

        <div className="mb-5">
          <h3 className="font-semibold text-slate-800">
            Company Details
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Company-wise employee information
          </p>
        </div>

        <div className="space-y-4">

          {companies.length > 0 ? (

            companies.map((company) => (

              <div
                key={company.id}
                className="flex justify-between items-center border-b border-slate-100 pb-3"
              >

                <div>
                  <p className="font-medium text-slate-800">
                    {company.name}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Company ID: {company.id}
                  </p>
                </div>

                <div className="text-right">

                  <p className="text-lg font-bold text-blue-600">
                    {company.employees_count}
                  </p>

                  <p className="text-xs text-slate-500">
                    Employees
                  </p>

                </div>

              </div>

            ))

          ) : (

            <p className="text-sm text-slate-500">
              No companies found.
            </p>

          )}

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

          <div className="text-sm text-slate-400">
            Recent activities API is not connected yet.
          </div>

        </div>

      </div>

    </div>
  );
}
