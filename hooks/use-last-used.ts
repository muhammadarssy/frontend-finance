import { useState, useEffect } from "react";

const LAST_USED_STORAGE_KEY = "last-used-preferences";

interface LastUsedPreferences {
  account?: string;
  category?: string;
  transactionType?: "income" | "expense";
}

export function useLastUsed() {
  const [preferences, setPreferences] = useState<LastUsedPreferences>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LAST_USED_STORAGE_KEY);
      if (stored) {
        try {
          setPreferences(JSON.parse(stored));
        } catch {
          // Ignore parse errors
        }
      }
    }
  }, []);

  const updateLastUsed = (key: keyof LastUsedPreferences, value: string) => {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(LAST_USED_STORAGE_KEY, JSON.stringify(updated));
    }
  };

  return {
    preferences,
    updateLastUsed,
  };
}
