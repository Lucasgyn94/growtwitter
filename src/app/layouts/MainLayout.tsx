import { lazy, Suspense, useState } from "react";
import { Outlet, useMatch, useNavigate } from "react-router-dom";
import { Alert, Box, Snackbar } from "@mui/material";

import { useAppDispatch } from "../store/hooks";
import { logout } from "../store/slices/authSlice";
import { api } from "../../services/api/api";

import { Sidebar } from "../../components/shared/Sidebar";
import { TrendsSidebar } from "../../components/shared/TrendsSidebar";
import { MobileBottomNavigation } from "../../components/shared/MobileBottomNavigation";

import { SkipLink } from "../../components/shared/SkipLink";

const TweetComposerDialog = lazy(() =>
    import("../../components/shared/TweetComposerDialog").then((module) => ({
        default: module.TweetComposerDialog,
    })),
);

export const MainLayout = () => {
    const [isSuccessSnackbarOpen, setIsSuccessSnackbarOpen] = useState(false);

    const [isTweetDialogOpen, setIsTweetDialogOpen] = useState(false);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const isExplorePage = Boolean(useMatch("/explore"));

    const handleTweetSuccess = () => {
        setIsSuccessSnackbarOpen(true);
    };

    const handleLogout = () => {
        dispatch(logout());
        dispatch(api.util.resetApiState());
        navigate("/login", { replace: true });
    };

    const handleOpenTweetDialog = () => {
        setIsTweetDialogOpen(true);
    };

    const handleCloseTweetDialog = () => {
        setIsTweetDialogOpen(false);
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                overflowX: "clip",
            }}
        >
            <SkipLink targetId="main-content" />
            <Box
                sx={{
                    display: "flex",
                    width: "100%",
                    maxWidth: 1170,
                    minHeight: "100vh",
                    mx: "auto",
                    justifyContent: "center",
                }}
            >
                <Sidebar
                    onLogout={handleLogout}
                    onCreateTweet={handleOpenTweetDialog}
                />

                <Box
                    component="main"
                    id="main-content"
                    tabIndex={-1}
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        maxWidth: 600,
                        borderRight: 1,
                        borderColor: "divider",
                        pb: {
                            xs: "calc(64px + env(safe-area-inset-bottom))",
                            sm: 0,
                        },

                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: -2,
                        },
                    }}
                >
                    <Outlet />
                </Box>

                <Box
                    sx={{
                        display: {
                            xs: "none",
                            lg: "block",
                        },
                        width: {
                            xs: 300,
                            xl: 320,
                        },
                        flexShrink: 0,
                    }}
                >
                    {!isExplorePage && <TrendsSidebar />}
                </Box>
            </Box>

            <MobileBottomNavigation
                onCreateTweet={handleOpenTweetDialog}
                onLogout={handleLogout}
            />

            <Suspense fallback={null}>
                {isTweetDialogOpen && (
                    <TweetComposerDialog
                        open={isTweetDialogOpen}
                        onClose={handleCloseTweetDialog}
                        onSuccess={handleTweetSuccess}
                    />
                )}
            </Suspense>

            <Snackbar
                open={isSuccessSnackbarOpen}
                autoHideDuration={4000}
                onClose={() => setIsSuccessSnackbarOpen(false)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setIsSuccessSnackbarOpen(false)}
                >
                    Tweet publicado com sucesso!
                </Alert>
            </Snackbar>
        </Box>
    );
};
