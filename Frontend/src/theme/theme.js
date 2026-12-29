import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#7C3AED",
      light: "#A78BFA",
      dark: "#5B21B6",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#64748B",
      light: "#94A3B8",
      dark: "#475569",
      contrastText: "#FFFFFF",
    },

    background: {
      default: "#F8F7FC",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#1E1B2E",
      secondary: "#77738A",
    },

    success: {
      main: "#16A34A",
    },

    warning: {
      main: "#F59E0B",
    },

    error: {
      main: "#DC2626",
    },

    divider: "#ECEAF2",
  },

  typography: {
    fontFamily: ["Inter", "Roboto", "Arial", "sans-serif"].join(","),

    h1: {
      fontSize: "2.25rem",
      fontWeight: 700,
    },

    h2: {
      fontSize: "1.875rem",
      fontWeight: 700,
    },

    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
    },

    h4: {
      fontSize: "1.25rem",
      fontWeight: 600,
    },

    h5: {
      fontSize: "1.125rem",
      fontWeight: 600,
    },

    h6: {
      fontSize: "1rem",
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "9px 20px",
          boxShadow: "none",
        },

        containedPrimary: {
          "&:hover": {
            backgroundColor: "#5B21B6",
            boxShadow: "none",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0px 2px 12px rgba(30, 27, 46, 0.04)",
          border: "1px solid #ECEAF2",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: "medium",
        fullWidth: true,
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
  },
});

export default theme;
