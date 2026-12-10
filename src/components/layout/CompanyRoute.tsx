
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';

export default function CompanyRoute() {
  const selectedCompany = useAuthStore(
    (state) => state.selectedCompany
  );

  return selectedCompany
    ? <Outlet />
    : <Navigate to="/select-company" replace />;
}
