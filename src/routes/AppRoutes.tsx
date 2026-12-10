import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import Dashboard from "../modules/dashboard/Dashboard";
import Login from "../modules/auth/Login";
import ProtectedRoute from '../components/layout/ProtectedRoute';
import Employees from '../modules/hrms/Employees';

function ModulePage({ title }: { title: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-8">
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      <p className="text-slate-500 mt-2">
        This module is ready for frontend implementation.
      </p>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/hrms/employees" element={<Employees />} />
        <Route path="/hrms/departments" element={<ModulePage title="Department Management" />} />
        <Route path="/hrms/attendance" element={<ModulePage title="Attendance Management" />} />
        <Route path="/hrms/leaves" element={<ModulePage title="Leave Management" />} />
        <Route path="/hrms/payroll" element={<ModulePage title="Payroll Management" />} />

        <Route path="/projects" element={<ModulePage title="Project Management" />} />
        <Route path="/tasks" element={<ModulePage title="Task Management" />} />
        <Route path="/timesheets" element={<ModulePage title="Timesheet Management" />} />

        <Route path="/safety/meetings" element={<ModulePage title="Safety Meetings" />} />
        <Route path="/safety/loa" element={<ModulePage title="LOA Management" />} />
        <Route path="/safety/attendance" element={<ModulePage title="Safety Attendance" />} />

        <Route path="/erp/dormitory" element={<ModulePage title="Dormitory Management" />} />
        <Route path="/erp/suppliers" element={<ModulePage title="Supplier Management" />} />
        <Route path="/erp/fsm" element={<ModulePage title="FSM Budget Management" />} />

        <Route path="/settings" element={<ModulePage title="Settings" />} />
        <Route path="*" element={<ModulePage title="Page Not Found" />} />
      </Route>

       <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Keep your existing HRMS, Projects, Safety and ERP routes here */}
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  
  );
}




