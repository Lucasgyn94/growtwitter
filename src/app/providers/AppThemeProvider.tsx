import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";

import { darkTheme, lightTheme } from "../../theme";
import { AppThemeContext, type ThemeMode } from "./AppThemeContext";

interface AppThemeProviderProps {
    children: ReactNode;
}

const THEME_STORAGE_KEY = "growtwitter-theme";

const getInitialTheme = (): ThemeMode => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    return savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : "light";
};

export function AppThemeProvider({ children }: AppThemeProviderProps) {
    const [mode, setMode] = useState<ThemeMode>(getInitialTheme);

    const toggleColorMode = () => {
        setMode((previousMode) => (previousMode === "dark" ? "light" : "dark"));
    };

    useEffect(() => {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
    }, [mode]);

    const theme = mode === "dark" ? darkTheme : lightTheme;

    return (
        <AppThemeContext.Provider value={{ mode, toggleColorMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />

                <GlobalStyles
                    styles={{
                        html: {
                            scrollbarGutter: "stable",
                        },
                    }}
                />

                {children}
            </ThemeProvider>
        </AppThemeContext.Provider>
    );
}
