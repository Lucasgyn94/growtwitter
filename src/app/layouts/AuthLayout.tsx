import type { ReactNode } from "react";

import { Box } from "@mui/material";

import { AuthBranding } from "../../features/auth/components/AuthBranding";

interface AuthLayoutProps {
    children: ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
    return (
        <Box
            component="main"
            sx={{
                minHeight: "100dvh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "background.default",
                px: {
                    xs: 1.5,
                    sm: 3,
                },
                py: {
                    xs: 2,
                    sm: 4,
                },
                boxSizing: "border-box",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: {
                        xs: "440px",
                        sm: "520px",
                        md: "1000px",
                        lg: "1120px",
                    },
                    minHeight: {
                        md: 340,
                    },
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        md: "row",
                    },
                    backgroundColor: "background.paper",
                    borderRadius: 3,
                    border: 1,
                    borderColor: "divider",
                    overflow: "hidden",
                }}
            >
                <AuthBranding />

                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        px: {
                            xs: 2,
                            sm: 4,
                            md: 5,
                        },
                        py: {
                            xs: 3,
                            sm: 4,
                            md: 5,
                        },
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            maxWidth: 400,
                            mx: "auto",
                        }}
                    >
                        {children}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};
