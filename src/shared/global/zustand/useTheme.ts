import { create } from "zustand";
import { AppThemeType } from "shared/theme/styled";
import { darkTheme, lightTheme } from "shared/theme";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeState = {
    isDark: boolean;
    theme: AppThemeType;
    setIsDark: (theme: boolean) => void;
};

export const useTheme = create<ThemeState>()(
    persist(
        (set) => ({
            isDark: false,
            theme: lightTheme,
            setIsDark: (isDark: boolean) =>
                set(() => ({
                    isDark,
                    theme: isDark ? darkTheme : lightTheme,
                })),
        }),
        {
            name: "theme",
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.theme = state.isDark ? darkTheme : lightTheme;
                }
            }
        }
    )
)