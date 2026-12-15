import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Users,
  ArrowRight,
  CheckCircle2,
  LogOut,
} from 'lucide-react';

import { useAuthStore } from '../../stores/authStore';
import type { Company } from '../../stores/authStore';
import api from '../../api/axios';

interface ApiCompany {
  id: number;
  name: string;
  code?: string;
  location?: string;
  employees_count?: number;
  employees?: number;
}

const companyColors = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-emerald-100 text-emerald-700',
];

export default function CompanySelection() {
  const navigate = useNavigate();

  const selectCompany = useAuthStore((state) => state.selectCompany);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const [companies, setCompanies] = useState<Company[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [role, setRole] = useState(user?.role || '');


  // Fetch companies based on authenticated user's role
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/companies');

        setRole(response.data.user_role || user?.role || '');

        const apiCompanies: ApiCompany[] =
          response.data.data || response.data.companies || [];

        const formattedCompanies: Company[] = apiCompanies.map(
          (company, index) => ({
            id: company.id,
            name: company.name,
            code: company.code || '',
            location: company.location || 'Location not available',
            employees:
              company.employees_count ?? company.employees ?? 0,
            color: companyColors[index % companyColors.length],
          })
        );

        setCompanies(formattedCompanies);
      } catch (err: any) {
        console.error('Company API error:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load companies. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const handleContinue = () => {
    const company = companies.find(
      (item) => item.id === selected
    );

    if (!company) return;

    selectCompany(company);

    navigate('/dashboard', { replace: true });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Building2 size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-800">
                HRM Enterprise
              </h1>
              <p className="text-xs text-slate-500">
                Company Workspace
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        {/* Welcome */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            WELCOME BACK
          </p>

          <h2 className="text-3xl font-bold text-slate-800">
            Select your company
          </h2>

          <p className="mt-2 text-slate-500">
            Hello {user?.name || 'User'}, choose a company
            workspace to continue.
          </p>

          <p className="mt-2 text-sm font-medium text-slate-600">
            Role: {(role || user?.role || 'User').replace(/[_-]/g, ' ').toUpperCase()}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-slate-500">
              Loading companies...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Company list */}
        {!loading && !error && companies.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {companies.map((company) => {
              const isSelected = selected === company.id;

              return (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => setSelected(company.id)}
                  className={`relative rounded-2xl border-2 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-lg ${
                    isSelected
                      ? 'border-blue-600 shadow-md'
                      : 'border-transparent shadow-sm hover:border-slate-300'
                  }`}
                >
                  {isSelected && (
                    <CheckCircle2
                      className="absolute right-5 top-5 text-blue-600"
                      size={22}
                    />
                  )}

                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${company.color}`}
                  >
                    <Building2 size={28} />
                  </div>

                  <h3 className="mb-1 pr-6 text-lg font-bold text-slate-800">
                    {company.name}
                  </h3>

                  <p className="mb-5 text-xs font-medium tracking-wider text-slate-400">
                    {company.code}
                  </p>

                  <div className="space-y-3 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      {company.location}
                    </div>

                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      {company.employees} Employees
                    </div>
                  </div>
                </button>
              );
            })}

          </div>
        )}

        {/* No companies */}
        {!loading && !error && companies.length === 0 && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <Building2
              size={40}
              className="mx-auto mb-3 text-slate-400"
            />
            <h3 className="text-lg font-semibold text-slate-800">
              No companies found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              No companies are assigned to your account.
              Please contact your administrator.
            </p>
          </div>
        )}

        {/* Continue */}
        {!loading && !error && companies.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
            <p className="text-sm text-slate-500">
              Please select a company to access its workspace.
            </p>

            <button
              onClick={handleContinue}
              disabled={selected === null}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
