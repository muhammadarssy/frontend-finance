import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  currency: string;
  dateFormat: string;
  notificationsEnabled: boolean;
  pinEnabled: boolean;
  pin?: string;
  setCurrency: (currency: string) => void;
  setDateFormat: (format: string) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setPin: (pin: string) => void;
  enablePin: (pin: string) => void;
  disablePin: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      currency: "IDR",
      dateFormat: "DD/MM/YYYY",
      notificationsEnabled: false,
      pinEnabled: false,
      setCurrency: (currency) => set({ currency }),
      setDateFormat: (format) => set({ dateFormat: format }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      setPin: (pin) => set({ pin }),
      enablePin: (pin) => set({ pinEnabled: true, pin }),
      disablePin: () => set({ pinEnabled: false, pin: undefined }),
    }),
    {
      name: "settings-storage",
    }
  )
);
