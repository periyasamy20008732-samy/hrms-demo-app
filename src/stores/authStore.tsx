import { create } from "zustand";
import { persist } from "zustand/middleware";
import api from "../api/axios";

export interface Company {
  id: number;
  name: string;
  code: string;
  location: string;
  employees: number;
  employees_count?: number;
  color: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
  company_id?: number | null;
  status?: string;

}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  selectedCompany: Company | null;

  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    password_confirmation: string,
  ) => Promise<void>;
  selectCompany: (company: Company) => void;
  setSelectedCompany: (company: Company | null) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      selectedCompany: null,

      // Laravel Passport Login API
      login: async (email, password) => {
        const response = await api.post("/login", {
          email,
          password,
        });

        const { user, token } = response.data;

        if (!token || !user) {
          throw new Error("Invalid login response from server");
        }

        // Save Passport access token
        localStorage.setItem("access_token", token);

        set({
          isAuthenticated: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role || "user",
            company_id: user.company_id ?? null,
            status: user.status || "active",
          },
          selectedCompany: null,
        });
      },
      // Laravel Passport Register API
      register: async (name, email, password, password_confirmation) => {
        const response = await api.post("/register", {
          name,
          email,
          password,
          password_confirmation,
        });

        const { user, token } = response.data;

        if (!token || !user) {
          throw new Error("Invalid registration response");
        }

        localStorage.setItem("access_token", token);

        set({
          isAuthenticated: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role || "user",
            company_id: user.company_id ?? null,
            status: user.status || "active",
          },
          selectedCompany: null,
        });
      },

      // Company selection
      selectCompany: (company) => {
        set({
          selectedCompany: company,
        });
      },
      setSelectedCompany: (company) => {
        set({
          selectedCompany: company,
        });
      },

      // Laravel Passport Logout API
      logout: async () => {
        try {
          if (localStorage.getItem("access_token")) {
            await api.post("/logout");
          }
        } catch (error) {
          console.error("Logout API error:", error);
        } finally {
          localStorage.removeItem("access_token");

          set({
            isAuthenticated: false,
            user: null,
            selectedCompany: null,
          });
        }
      },
    }),
    {
      name: "hrm-auth",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        selectedCompany: state.selectedCompany,
      }),
    },
  ),
);
