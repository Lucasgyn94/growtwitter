import { useState } from "react";
import type { MouseEvent } from "react";

import { NavLink, useLocation } from "react-router-dom";

import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";

import HomeOutlined from "@mui/icons-material/HomeOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import Tag from "@mui/icons-material/Tag";
import Add from "@mui/icons-material/Add";
import MoreHoriz from "@mui/icons-material/MoreHoriz";

import { useAppSelector } from "../../../app/store/hooks";

import { AccountMenu } from "../AccountMenu";

interface MobileBottomNavigationProps {
    onCreateTweet: () => void;
    onLogout: () => void;
}

const ACCOUNT_MENU_ID = "mobile-account-menu";
const ACCOUNT_MENU_BUTTON_ID = "mobile-account-menu-button";

export const MobileBottomNavigation = ({
    onCreateTweet,
    onLogout,
}: MobileBottomNavigationProps) => {
    const { pathname } = useLocation();

    const user = useAppSelector((state) => state.auth.user);

    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

    const isMenuOpen = Boolean(menuAnchor);

    const profilePath = user?.id ? `/profile/${user.id}` : null;

    const selectedValue =
        pathname === "/"
            ? "/"
            : pathname === "/explore"
              ? "/explore"
              : profilePath && pathname === profilePath
                ? "/profile"
                : false;

    const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
        setMenuAnchor(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setMenuAnchor(null);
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
                showLabels
                sx={{
                    height: 64,
                    bgcolor: "background.paper",

                    "& .MuiBottomNavigationAction-root": {
                        flex: 1,
                        minWidth: 0,
                        maxWidth: "none",
                        px: 0.5,

                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: -2,
                        },
                    },

                    "& .MuiBottomNavigationAction-label": {
                        fontSize: "0.75rem",
                        whiteSpace: "nowrap",
                    },

                    "& .MuiBottomNavigationAction-label.Mui-selected": {
                        fontSize: "0.75rem",
                    },
                }}
            >
                <BottomNavigationAction
                    component={NavLink}
                    to="/"
                    end
                    label="Início"
                    value="/"
                    icon={<HomeOutlined aria-hidden="true" />}
                />

                <BottomNavigationAction
                    component={NavLink}
                    to="/explore"
                    end
                    label="Explorar"
                    value="/explore"
                    icon={<Tag aria-hidden="true" />}
                />

                <BottomNavigationAction
                    label="Tweetar"
                    value="compose"
                    icon={<Add aria-hidden="true" />}
                    onClick={onCreateTweet}
                />

                {profilePath ? (
                    <BottomNavigationAction
                        component={NavLink}
                        to={profilePath}
                        end
                        label="Perfil"
                        value="/profile"
                        icon={<PersonOutlined aria-hidden="true" />}
                    />
                ) : (
                    <BottomNavigationAction
                        label="Perfil"
                        value="/profile"
                        icon={<PersonOutlined aria-hidden="true" />}
                        disabled
                    />
                )}

                <BottomNavigationAction
                    id={ACCOUNT_MENU_BUTTON_ID}
                    label="Mais"
                    value="more"
                    icon={<MoreHoriz aria-hidden="true" />}
                    onClick={handleOpenMenu}
                    aria-label="Mais opções de conta"
                    aria-haspopup="menu"
                    aria-expanded={isMenuOpen}
                    aria-controls={isMenuOpen ? ACCOUNT_MENU_ID : undefined}
                />
            </BottomNavigation>

            <AccountMenu
                id={ACCOUNT_MENU_ID}
                buttonId={ACCOUNT_MENU_BUTTON_ID}
                anchorEl={menuAnchor}
                onClose={handleCloseMenu}
                onLogout={onLogout}
            />
        </Paper>
    );
};
