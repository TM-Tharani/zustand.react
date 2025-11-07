import { create } from "zustand";

const useUserStore = create((set) => ({
  username: "",
  theme: "light",
  setUsername: (name) => set({ username: name }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
  logout: () => set({ username: "" }),
}));

export default useUserStore;
