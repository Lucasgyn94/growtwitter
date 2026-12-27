import { useState } from "react";
import type { MouseEvent } from "react";

import { Box, IconButton, Stack, Tooltip, Typography } from "@mui/material";

import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import MoreHoriz from "@mui/icons-material/MoreHoriz";

import { useAppSelector } from "../../../app/store/hooks";
import { useAppTheme } from "../../../app/providers/useAppTheme";

import UserAvatar from "../UserAvatar";
import { AccountMenu } from "../AccountMenu";

interface SidebarAccountProps {
    onLogout: () => void;
}

const ACCOUNT_MENU_ID = "desktop-account-menu";
const ACCOUNT_MENU_BUTTON_ID = "desktop-account-menu-button";

export const SidebarAccount = ({ onLogout }: SidebarAccountProps) => {
    const user = useAppSelector((state) => state.auth.user);
    const { mode, toggleColorMode } = useAppTheme();

    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

    const isMenuOpen = Boolean(menuAnchor);

    const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
        setMenuAnchor(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setMenuAnchor(null);
    };

    const themeLabel =
        mode === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

    const iconButtonStyles = {
        width: 36,
        height: 36,
        flexShrink: 0,
        color: "text.secondary",

        "& .MuiSvgIcon-root": {
            fontSize: 20,
        },

        "&:hover": {
            color: "text.primary",
            backgroundColor: "action.hover",
        },

        "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 2,
        },
    };

    return (
        <Stack
            direction={{
                sm: "column",
                md: "row",
            }}
            spacing={{
                sm: 1,
                md: 0.5,
            }}
            sx={{
                alignItems: "center",
                justifyContent: {
                    sm: "center",
                    md: "flex-start",
                },
                minWidth: 0,
                width: "100%",
                flexShrink: 0,
                mt: 2,
            }}
        >
            <UserAvatar
                src={user?.imageUrl}
                name={user?.name}
                sx={{
                    width: {
                        sm: 36,
                        md: 40,
                    },
                    height: {
                        sm: 36,
                        md: 40,
                    },
                    flexShrink: 0,
                }}
            />

            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: {
                        sm: "none",
                        md: "block",
                    },
                }}
            >
                <Tooltip title={user?.name ?? ""} placement="top" arrow>
                    <Typography
                        variant="body2"
                        sx={{
                            fontWeight: "bold",
                            lineHeight: 1.4,
                        }}
                        noWrap
                    >
                        {user?.name}
                    </Typography>
                </Tooltip>

                <Tooltip
                    title={user?.username ? `@${user.username}` : ""}
                    placement="top"
                    arrow
                >
                    <Typography
                        variant="caption"
                        component="p"
                        sx={{
                            color: "text.secondary",
                            lineHeight: 1.4,
                        }}
                        noWrap
                    >
                        {user?.username ? `@${user.username}` : ""}
                    </Typography>
                </Tooltip>
            </Box>

            <Tooltip title={themeLabel} placement="right">
                <IconButton
                    onClick={toggleColorMode}
                    aria-label={themeLabel}
                    size="small"
                    sx={iconButtonStyles}
                >
                    {mode === "dark" ? (
                        <LightModeOutlined aria-hidden="true" />
                    ) : (
                        <DarkModeOutlined aria-hidden="true" />
                    )}
                </IconButton>
            </Tooltip>

            <Tooltip title="Opções de conta" placement="right">
                <IconButton
                    id={ACCOUNT_MENU_BUTTON_ID}
                    onClick={handleOpenMenu}
                    aria-label="Opções de conta"
                    aria-haspopup="menu"
                    aria-expanded={isMenuOpen}
                    aria-controls={isMenuOpen ? ACCOUNT_MENU_ID : undefined}
                    size="small"
                    sx={iconButtonStyles}
                >
                    <MoreHoriz aria-hidden="true" />
                </IconButton>
            </Tooltip>

            <AccountMenu
                id={ACCOUNT_MENU_ID}
                buttonId={ACCOUNT_MENU_BUTTON_ID}
                anchorEl={menuAnchor}
                onClose={handleCloseMenu}
                onLogout={onLogout}
                showThemeOption={false}
            />
        </Stack>
    );
};
