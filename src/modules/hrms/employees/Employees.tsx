
import { useEffect, useMemo, useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Filter,
  Eye,
} from 'lucide-react';

import { useAuthStore } from '../../../stores/authStore';
import api from '../../../api/axios';
import type { Employee } from './types.ts';

export default function Employees() {
  const selectedCompany = useAuthStore(
    (state) => state.selectedCompany
  );

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);

  // Fetch employees from Laravel API
  useEffect(() => {
    if (!selectedCompany?.id) {
      setEmployees([]);
      return;
    }

    const controller = new AbortController();

    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/employees', {
          params: {
            company_id: selectedCompany.id,
          },
          signal: controller.signal,
        });

        const result = response.data.data;

        const employeeList = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        setEmployees(employeeList.map((employee: any) => ({
          ...employee,
          name:
            employee.name ||
            [employee.first_name, employee.last_name].filter(Boolean).join(' '),
          employeeCode: employee.employeeCode || String(employee.id),
          status: employee.status
            ? employee.status.charAt(0).toUpperCase() + employee.status.slice(1).toLowerCase()
            : 'Active',
        })));

      } catch (err: any) {
        if (err.code === 'ERR_CANCELED') return;

        setError(
          err.response?.data?.message ||
          'Unable to load employees.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchEmployees();

    return () => controller.abort();

  }, [selectedCompany?.id]);

  // Search and status filtering
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        employee.name?.toLowerCase().includes(query) ||
        employee.employeeCode?.toLowerCase().includes(query) ||
        employee.email?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' ||
        employee.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  // Employee statistics
  const activeCount = employees.filter(
    (employee) => employee.status === 'Active'
  ).length;

  const inactiveCount = employees.filter(
    (employee) => employee.status === 'Inactive'
  ).length;

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Employee Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {selectedCompany?.name} - Manage your employees
          </p>
        </div>

        <button
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              <Users size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Total Employees</p>
              <h2 className="text-2xl font-bold">
                {employees.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Active Employees</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Inactive Employees</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            {inactiveCount}
          </h2>
        </div>

      </div>

      {/* Employee Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-4 md:flex-row">

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 md:w-72"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-400" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Employee ID</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Designation</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    Loading employees...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-red-500">
                    {error}
                  </td>
                </tr>
              )}

              {!loading && !error && filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-slate-50">

                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {employee.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {employee.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {employee.employeeCode}
                  </td>

                  <td className="px-5 py-4">
                    {employee.department}
                  </td>

                  <td className="px-5 py-4">
                    {employee.designation}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      employee.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : employee.status === 'Inactive'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                    }`}>
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setViewEmployee(employee)}
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      title="View employee"
                    >
                      <Eye size={18} />
                    </button>
                  </td>

                </tr>
              ))}

              {!loading && !error && filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                    No employees found for this company.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-sm text-slate-500">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>

      </div>

      {/* Employee Details Modal */}
      {viewEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Employee Details
              </h2>

              <button
                onClick={() => setViewEmployee(null)}
                className="text-slate-500 hover:text-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p><strong>Name:</strong> {viewEmployee.name}</p>
              <p><strong>Employee ID:</strong> {viewEmployee.employeeCode}</p>
              <p><strong>Email:</strong> {viewEmployee.email}</p>
              <p><strong>Phone:</strong> {viewEmployee.phone}</p>
              <p><strong>Department:</strong> {viewEmployee.department}</p>
              <p><strong>Designation:</strong> {viewEmployee.designation}</p>
              <p><strong>Joining Date:</strong> {viewEmployee.joiningDate}</p>
              <p><strong>Status:</strong> {viewEmployee.status}</p>
            </div>

            <button
              onClick={() => setViewEmployee(null)}
              className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
