import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiClient } from "@/lib/api-client";

export interface User {
  id: string;
  name: string;
  email: string;
  defaultCurrency?: string;
  timezone?: string;
  createdAt?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        try {
          const response = await apiClient.login(email, password);
          
          if (response.success && response.data) {
            const { token, user } = response.data;
            
            // Store token in localStorage for API client
            if (typeof window !== "undefined") {
              localStorage.setItem("auth-token", token);
            }
            
            set({
              user,
              token,
              isAuthenticated: true,
            });
          } else {
            throw new Error(response.message || "Login failed");
          }
        } catch (error) {
          if (error instanceof Error) {
            throw error;
          }
          throw new Error("Login failed");
        }
      },
      register: async (name: string, email: string, password: string) => {
        try {
          const response = await apiClient.register(name, email, password);
          
          if (response.success && response.data) {
            const { token, user } = response.data;
            
            // Store token in localStorage for API client
            if (typeof window !== "undefined") {
              localStorage.setItem("auth-token", token);
            }
            
            set({
              user,
              token,
              isAuthenticated: true,
            });
          } else {
            throw new Error(response.message || "Registration failed");
          }
        } catch (error) {
          if (error instanceof Error) {
            throw error;
          }
          throw new Error("Registration failed");
        }
      },
      logout: () => {
        // Remove token from localStorage
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth-token");
        }
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
      setUser: (user: User) => {
        set({ user });
      },
      setToken: (token: string) => {
        // Store token in localStorage for API client
        if (typeof window !== "undefined") {
          localStorage.setItem("auth-token", token);
        }
        set({ token, isAuthenticated: true });
      },
    }),
    {
      name: "auth-storage",
      // Only persist user and token, isAuthenticated will be derived
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
      // Restore isAuthenticated from token on rehydrate
      onRehydrateStorage: () => (state) => {
        if (state && state.token) {
          state.isAuthenticated = true;
        }
      },
    }
  )
);
