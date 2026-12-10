
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Company {
  id: number;
  name: string;
  code: string;
  location: string;
  employees: number;
  color: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: {
    name: string;
    email: string;
  } | null;
  selectedCompany: Company | null;
  login: (email: string, password: string) => boolean;
  selectCompany: (company: Company) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      selectedCompany: null,

      login: (email, password) => {
        if (
          email === 'admin@example.com' &&
          password === 'password123'
        ) {
          set({
            isAuthenticated: true,
            user: {
              name: 'Admin User',
              email,
            },
            selectedCompany: null,
          });

          return true;
        }

        return false;
      },

      selectCompany: (company) => {
        set({ selectedCompany: company });
      },

      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          selectedCompany: null,
        });
      },
    }),
    {
      name: 'hrm-auth',
    }
  )
);
