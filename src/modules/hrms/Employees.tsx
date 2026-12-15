
import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";

interface Employee {
  id: number;
  name: string;
  eid: string;
}

type SortKey = "name" | "eid";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Fetch employees from Laravel API
  useEffect(() => {
    const controller = new AbortController();

    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/employees", {
          signal: controller.signal,
        });

        // Supports Laravel paginator and custom API responses
        const result = response.data.data;

        const employeeList = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        setEmployees(employeeList);
      } catch (err: any) {
        if (err.code === "ERR_CANCELED") return;

        setError(
          err.response?.data?.message ||
          "Unable to load employees. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchEmployees();

    return () => controller.abort();
  }, []);

  // Search and sorting
  const filteredEmployees = useMemo(() => {
    const query = search.toLowerCase().trim();

    return employees
      .filter(
        (employee) =>
          employee.name?.toLowerCase().includes(query) ||
          employee.eid?.toLowerCase().includes(query)
      )
      .sort((first, second) => {
        const comparison = (first[sortKey] || "").localeCompare(
          second[sortKey] || ""
        );

        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [employees, search, sortKey, sortDirection]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;

  const visibleEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + pageSize
  );

  const changeSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((current) =>
        current === "asc" ? "desc" : "asc"
      );
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }

    setPage(1);
  };

  const sortIndicator = (key: SortKey) =>
    sortKey === key
      ? sortDirection === "asc"
        ? " ↑"
        : " ↓"
      : "";

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Employees
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View and search employee records.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Search and page size */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span>Show</span>

            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
              className="rounded-md border border-slate-300 bg-white px-2 py-1.5"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>

            <span>entries</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <label htmlFor="employee-search">Search:</label>

            <input
              id="employee-search"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search employees..."
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 sm:w-56"
            />
          </div>
        </div>

        {/* Employee table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="w-20 px-6 py-4">#</th>

                <th className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => changeSort("name")}
                  >
                    Employee Name{sortIndicator("name")}
                  </button>
                </th>

                <th className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => changeSort("eid")}
                  >
                    EID{sortIndicator("eid")}
                  </button>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading && (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center">
                    Loading employees...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-10 text-center text-red-500"
                  >
                    {error}
                    <button
                      onClick={() => window.location.reload()}
                      className="ml-2 underline"
                    >
                      Retry
                    </button>
                  </td>
                </tr>
              )}

              {!loading && !error && visibleEmployees.map(
                (employee, index) => (
                  <tr
                    key={employee.id}
                    className="text-sm text-slate-700 hover:bg-yellow-50"
                  >
                    <td className="px-6 py-4 text-slate-500">
                      {startIndex + index + 1}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {employee.name}
                    </td>

                    <td className="px-6 py-4">
                      {employee.eid}
                    </td>
                  </tr>
                )
              )}

              {!loading && !error && visibleEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No matching records found
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && !error && (
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">

            <p>
              Showing{" "}
              {filteredEmployees.length === 0 ? 0 : startIndex + 1}
              {" "}to{" "}
              {Math.min(startIndex + pageSize, filteredEmployees.length)}
              {" "}of {filteredEmployees.length} entries
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={safePage === 1}
                className="rounded-md border border-slate-300 px-3 py-1.5 disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  className={`h-8 min-w-8 rounded-md border px-2 ${
                    safePage === pageNumber
                      ? "border-yellow-500 bg-yellow-400 text-slate-950"
                      : "border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setPage((current) =>
                    Math.min(totalPages, current + 1)
                  )
                }
                disabled={safePage === totalPages}
                className="rounded-md border border-slate-300 px-3 py-1.5 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
