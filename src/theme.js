import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// color design tokens export
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#ffffff",
          200: "#ffffff",
          300: "#ffffff",
          400: "#ffffff",
          500: "#ffffff",
          600: "#ffffff",
          700: "#ffffff",
          800: "#ffffff",
          900: "#ffffff",
        },
        primary: {
          100: "#f8f7f1",
          200: "#e9e5d5",
          300: "#ffffff",
          400: "#111111",
          500: "#090909",
          600: "#060606",
          700: "#040404",
          800: "#020202",
          900: "#000000",
        },
        greenAccent: {
          100: "#ffe5eb",
          200: "#ffb3c1",
          300: "#ff8097",
          400: "#e63255",
          500: "#c50022",
          600: "#9e001b",
          700: "#750014",
          800: "#4d000d",
          900: "#260006",
        },
        redAccent: {
          100: "#ffe5eb",
          200: "#ffb3c1",
          300: "#ff8097",
          400: "#e63255",
          500: "#c50022",
          600: "#9e001b",
          700: "#750014",
          800: "#4d000d",
          900: "#260006",
        },
        blueAccent: {
          100: "#ffffff",
          200: "#f5f5f5",
          300: "#d8d8d8",
          400: "#a8a8a8",
          500: "#707070",
          600: "#4a4a4a",
          700: "#242424",
          800: "#121212",
          900: "#050505",
        },
      }
    : {
        grey: {
          100: "#ffffff",
          200: "#ffffff",
          300: "#ffffff",
          400: "#ffffff",
          500: "#ffffff",
          600: "#ffffff",
          700: "#ffffff",
          800: "#ffffff",
          900: "#ffffff",
        },
        primary: {
          100: "#000000",
          200: "#050505",
          300: "#ffffff",
          400: "#f8f7f1",
          500: "#181818",
          600: "#5c5c5c",
          700: "#b5ac8a",
          800: "#d7d7d7",
          900: "#ffffff",
        },
        greenAccent: {
          100: "#260006",
          200: "#4d000d",
          300: "#750014",
          400: "#9e001b",
          500: "#c50022",
          600: "#e63255",
          700: "#ff8097",
          800: "#ffb3c1",
          900: "#ffe5eb",
        },
        redAccent: {
          100: "#260006",
          200: "#4d000d",
          300: "#750014",
          400: "#9e001b",
          500: "#c50022",
          600: "#e63255",
          700: "#ff8097",
          800: "#ffb3c1",
          900: "#ffe5eb",
        },
        blueAccent: {
          100: "#050505",
          200: "#121212",
          300: "#242424",
          400: "#4a4a4a",
          500: "#707070",
          600: "#a8a8a8",
          700: "#d8d8d8",
          800: "#f5f5f5",
          900: "#ffffff",
        },
      }),
});

// mui theme settings
export const themeSettings = (mode) => {
  const colors = tokens(mode);
  return {
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            // palette values for dark mode
            primary: {
              main: colors.primary[500],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[500],
            },
            text: {
              primary: "#ffffff",
              secondary: "#ffffff",
              disabled: "#ffffff",
            },
          }
        : {
            // palette values for light mode
            primary: {
              main: colors.primary[100],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#f8f7f1",
            },
            text: {
              primary: "#ffffff",
              secondary: "#ffffff",
              disabled: "#ffffff",
            },
          }),
    },
    typography: {
      fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 40,
      },
      h2: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 16,
      },
      h6: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 14,
      },
    },
  };
};

// context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return [theme, colorMode];
};
