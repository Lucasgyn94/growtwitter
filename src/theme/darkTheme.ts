import { createTheme } from "@mui/material/styles";

import { typography } from "./typography";

export const darkTheme = createTheme({
    typography,

    palette: {
        mode: "dark",
        primary: {
            main: "#1D9BF0",
        },
        background: {
            default: "#0B0707",
            paper: "#16181C",
        },
        text: {
            primary: "#F2F2F2",
            secondary: "#8B98A5",
        },
    },
});
