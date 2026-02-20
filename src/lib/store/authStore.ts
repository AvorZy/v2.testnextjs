// lib/store/authStore.ts
import { create } from "zustand";
import api from "../api/api";
import { AxiosError } from "axios";
import { AuthState, LoginCredentials, RegisterCredentials } from "../types/auth";

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  checkAuth: () => Promise<void>;
  fetchUserData: () => Promise<void>;
  startSessionWatch: () => () => void;
  stopSessionWatch: () => void;
}

let sessionWatchInterval: NodeJS.Timeout | null = null;

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // ✅ Fetch user data (reusable)
  fetchUserData: async () => {
    try {
      const res = await api.get("/api/users", { withCredentials: true });
      if (res.data?.user) {
        set({ 
          user: res.data.user, 
          isAuthenticated: true,
          error: null 
        });
        return res.data.user;
      } else {
        set({ user: null, isAuthenticated: false });
        return null;
      }
    } catch (err) {
      set({ user: null, isAuthenticated: false });
      return null;
    }
  },

  // ✅ LOGIN
  login: async (credentials: LoginCredentials) => {
    try {
      set({ isLoading: true, error: null });
      
      const res = await api.post("/api/auth/login", credentials, {
        withCredentials: true,
      });

      // Backend returns user data
      if (res.data?.user) {
        set({
          user: res.data.user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        // Fetch user data if not returned
        await get().fetchUserData();
        set({ isLoading: false });
      }

      // Start watching session after successful login
      get().startSessionWatch();
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      set({
        isLoading: false,
        isAuthenticated: false,
        user: null,
        error: error.response?.data?.message || "Failed to login",
      });
      throw error;
    }
  },

  // ✅ REGISTER
  register: async (credentials: RegisterCredentials) => {
    try {
      set({ isLoading: true, error: null });
      
      const res = await api.post("/api/auth/register", credentials, {
        withCredentials: true,
      });

      if (res.data?.user) {
        set({
          user: res.data.user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        await get().fetchUserData();
        set({ isLoading: false });
      }

      // Start watching session after successful registration
      get().startSessionWatch();
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      set({
        isLoading: false,
        isAuthenticated: false,
        user: null,
        error: error.response?.data?.message || "Failed to register",
      });
      throw error;
    }
  },

  // ✅ LOGOUT
  logout: async () => {
    try {
      set({ isLoading: true });
      get().stopSessionWatch(); // Stop watching before logout
      await api.post("/api/auth/logout", {}, { withCredentials: true });
    } catch {
      // Ignore errors
    } finally {
      set({ 
        user: null, 
        isAuthenticated: false, 
        error: null,
        isLoading: false 
      });
    }
  },

  clearError: () => set({ error: null }),

  // ✅ CHECK AUTH - Silent check on app load
  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get("/api/users", { withCredentials: true });
      if (res.data?.user) {
        set({ 
          user: res.data.user, 
          isAuthenticated: true,
          isLoading: false 
        });
        // Start session watch if user is authenticated
        get().startSessionWatch();
      } else {
        set({ 
          user: null, 
          isAuthenticated: false,
          isLoading: false 
        });
      }
    } catch {
      // Silent fail - user not logged in
      set({ 
        user: null, 
        isAuthenticated: false,
        isLoading: false 
      });
    }
  },

  // ✅ START SESSION WATCHER
  startSessionWatch: () => {
    // Don't start if already running
    if (sessionWatchInterval) {
      return () => {}; // Return empty cleanup
    }

    const checkSession = async () => {
      const { isAuthenticated } = get();
      
      // Only check if user is authenticated
      if (!isAuthenticated) {
        get().stopSessionWatch();
        return;
      }

      try {
        const res = await api.get("/api/users", { withCredentials: true });
        
        // Update user data if changed
        if (res.data?.user) {
          const currentUser = get().user;
          const newUser = res.data.user;
          
          // Only update if user data actually changed
          if (JSON.stringify(currentUser) !== JSON.stringify(newUser)) {
            set({ user: newUser });
          }
        }
      } catch (err) {
        const error = err as AxiosError;
        
        // Session expired - logout user
        if (error.response?.status === 401) {
          get().stopSessionWatch();
          set({ 
            user: null, 
            isAuthenticated: false,
            error: "Your session has expired. Please login again." 
          });
        }
      }
    };

    // Check every 30 seconds (better than 5s for performance)
    sessionWatchInterval = setInterval(checkSession, 10000);

    // Return cleanup function
    return () => {
      get().stopSessionWatch();
    };
  },

  // ✅ STOP SESSION WATCHER
  stopSessionWatch: () => {
    if (sessionWatchInterval) {
      clearInterval(sessionWatchInterval);
      sessionWatchInterval = null;
    }
  },
}));