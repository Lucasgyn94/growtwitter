import { Outlet, useNavigate } from "react-router-dom"
import { useAppDispatch } from "../store/hooks"
import { logout } from "../store/slices/authSlice";
import { api } from '../../services/api/api';
import { Box } from "@mui/material";
import { Sidebar } from "../../components/shared/Sidebar";
import { TrendsSidebar } from "../../components/shared/TrendsSidebar";
import { useState } from "react";
import { TweetComposerDialog } from "../../components/shared/TweetComposerDialog";

export const MainLayout = () => {
    const [ isTweetDialogOpen, setIsTweetDialogOpen ] = useState(false);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        dispatch(api.util.resetApiState());
        navigate('/login', {replace: true});
    }

    const handleOpenTweetDialog = () => {
        setIsTweetDialogOpen(true);
    }

    const handleCloseTweetDialog = () => {
        setIsTweetDialogOpen(false);
    }

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar
                onLogout={handleLogout}
                onCreateTweet={handleOpenTweetDialog}
            />

            <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
                <Outlet />
            </Box>

            <TrendsSidebar />

            <TweetComposerDialog
                open={isTweetDialogOpen}
                onClose={handleCloseTweetDialog}/>
        </Box>
    )
}