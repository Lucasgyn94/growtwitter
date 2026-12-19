
import { useState } from "react";
import type { MouseEvent } from "react";

import {
    Avatar,
    Box,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";

import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import MoreHoriz from "@mui/icons-material/MoreHoriz";

import { useAppSelector } from "../../../app/store/hooks";
import { useAppTheme } from "../../../app/providers/useAppTheme";

interface SidebarAccountProps {
    onLogout: () => void;
}

export const SidebarAccount = ({ onLogout }: SidebarAccountProps) => {
    const user = useAppSelector((state) => state.auth.user);
    const { mode, toggleColorMode } = useAppTheme();

    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

    const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
        setMenuAnchor(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setMenuAnchor(null);
    };

    const handleLogout = () => {
        handleCloseMenu();
        onLogout();
    };

    const themeLabel =
        mode === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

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
            }}
        >
            <Avatar
                src={user?.imageUrl ?? undefined}
                alt={user?.name ?? "Usuário"}
                sx={{
                    width: {
                        sm: 36,
                        md: 40,
                    },
                    height: {
                        sm: 36,
                        md: 40,
                    },
                }}
            >
                {user?.name?.charAt(0)}
            </Avatar>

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
                <Typography
                    variant="body2"
                    sx={{ fontWeight: "bold" }}
                    noWrap
                >
                    {user?.name}
                </Typography>

                <Typography
                    variant="caption"
                    sx={{ color: "text.secondary" }}
                    noWrap
                >
                    @{user?.username}
                </Typography>
            </Box>

            <Tooltip title={themeLabel} placement="right">
                <IconButton
                    onClick={toggleColorMode}
                    aria-label={themeLabel}
                    size="small"
                >
                    {mode === "dark" ? (
                        <LightModeOutlined />
                    ) : (
                        <DarkModeOutlined />
                    )}
                </IconButton>
            </Tooltip>

            <Tooltip title="Opções de conta" placement="right">
                <IconButton
                    onClick={handleOpenMenu}
                    aria-label="Opções de conta"
                    aria-haspopup="true"
                    aria-expanded={Boolean(menuAnchor)}
                    size="small"
                >
                    <MoreHoriz />
                </IconButton>
            </Tooltip>

            <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={handleCloseMenu}
            >
                <MenuItem onClick={handleLogout}>
                    Sair
                </MenuItem>
            </Menu>
        </Stack>
    );
};
