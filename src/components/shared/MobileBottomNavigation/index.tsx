
import type { SyntheticEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
} from "@mui/material";

import HomeOutlined from "@mui/icons-material/HomeOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import Tag from "@mui/icons-material/Tag";
import Add from "@mui/icons-material/Add";

import { useAppSelector } from "../../../app/store/hooks";

interface MobileBottomNavigationProps {
    onCreateTweet: () => void;
}

export const MobileBottomNavigation = ({
    onCreateTweet,
}: MobileBottomNavigationProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    const user = useAppSelector((state) => state.auth.user);

    // Identifica a rota atualmente selecionada.
    const selectedValue = location.pathname.startsWith("/profile")
        ? "/profile"
        : location.pathname === "/explore"
          ? "/explore"
          : "/";

    const handleNavigationChange = (
        _event: SyntheticEvent,
        newValue: string,
    ) => {
        switch (newValue) {
            case "/":
                navigate("/");
                break;

            case "/explore":
                navigate("/explore");
                break;

            case "/profile":
                if (user?.id) {
                    navigate(`/profile/${user.id}`);
                }
                break;

            case "compose":
                onCreateTweet();
                break;
        }
    };

    return (
        <Paper
            component="nav"
            aria-label="Navegação principal para dispositivos móveis"
            elevation={8}
            sx={{
                display: {
                    xs: "block",
                    sm: "none",
                },
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: (theme) => theme.zIndex.appBar,
                borderTop: 1,
                borderColor: "divider",
                borderRadius: 0,
                pb: "env(safe-area-inset-bottom)",
            }}
        >
            <BottomNavigation
                value={selectedValue}
                onChange={handleNavigationChange}
                showLabels
                sx={{
                    height: 64,
                    bgcolor: "background.paper",
                }}
            >
                <BottomNavigationAction
                    label="Início"
                    value="/"
                    icon={<HomeOutlined aria-hidden="true" />}
                />

                <BottomNavigationAction
                    label="Explorar"
                    value="/explore"
                    icon={<Tag aria-hidden="true" />}
                />

                <BottomNavigationAction
                    label="Tweetar"
                    value="compose"
                    icon={<Add aria-hidden="true" />}
                    aria-label="Criar um novo tweet"
                />

                <BottomNavigationAction
                    label="Perfil"
                    value="/profile"
                    icon={<PersonOutlined aria-hidden="true" />}
                    disabled={!user?.id}
                />
            </BottomNavigation>
        </Paper>
    );
};
