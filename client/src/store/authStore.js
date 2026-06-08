import { create } from "zustand";

const storedUser = localStorage.getItem("avs-user");

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("avs-token") || "",
  user: storedUser ? JSON.parse(storedUser) : null,
  setSession: ({ token, user }) => {
    localStorage.setItem("avs-token", token);
    localStorage.setItem("avs-user", JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem("avs-token");
    localStorage.removeItem("avs-user");
    set({ token: "", user: null });
  }
}));
