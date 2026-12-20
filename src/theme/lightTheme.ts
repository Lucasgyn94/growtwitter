import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#0969A6",
        },
        background: {
            default: "#F2F2F2",
            paper: "#F7F9FA",
        },
        text: {
            primary: "#0F1419",
            secondary: "#536471",
        },
    },
});
