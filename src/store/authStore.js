import create from 'zustand';

const getInitialUser = () => {
  try {
    const raw = localStorage.getItem("user-info");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("user-info");
    return null;
  }
};

const useAuthStore = create((set) => ({
  user: getInitialUser(),

  login: (user) => {
    localStorage.setItem("user-info", JSON.stringify(user));
    set({ user });
  },

  logout: () => {
    localStorage.removeItem("user-info");
    set({ user: null });
  },

  setUser: (user) => {
    localStorage.setItem("user-info", JSON.stringify(user));
    set({ user });
  },
}));

export default useAuthStore;