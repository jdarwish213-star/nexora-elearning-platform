
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useLanguageStore = create(
  persist(
    (set, get) => ({
      // Current language
      language: "en",

      // Change language
      setLanguage: (newLanguage) => {
        set({ language: newLanguage });
      },

      // Toggle between English and Arabic
      toggleLanguage: () => {
        const newLanguage =
          get().language === "en" ? "ar" : "en";

        set({ language: newLanguage });
      },
    }),
    {
      name: "nexora-language",
    }
  )
);
