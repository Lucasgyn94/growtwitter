import { Menu, MenuItem, ListItemIcon, ListItemText } from "@mui/material";

import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";

import { useAppTheme } from "../../../app/providers/useAppTheme";

interface AccountMenuProps {
    id: string;
    buttonId: string;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    onLogout: () => void;
    showThemeOption?: boolean;
}

export const AccountMenu = ({
    id,
    buttonId,
    anchorEl,
    onClose,
    onLogout,
    showThemeOption = true,
}: AccountMenuProps) => {
    const { mode, toggleColorMode } = useAppTheme();

    const isOpen = Boolean(anchorEl);

    const themeLabel =
        mode === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

    const handleToggleTheme = () => {
        toggleColorMode();
        onClose();
    };

    const handleLogout = () => {
        onClose();
        onLogout();
    };

    return (
        <Menu
            anchorEl={anchorEl}
            open={isOpen}
            onClose={onClose}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            slotProps={{
                list: {
                    id,
                    "aria-labelledby": buttonId,
                },
                paper: {
                    sx: {
                        minWidth: 200,
                        borderRadius: 2,
                    },
                },
            }}
        >
            {showThemeOption && (
                <MenuItem onClick={handleToggleTheme}>
                    <ListItemIcon>
                        {mode === "dark" ? (
                            <LightModeOutlined aria-hidden="true" />
                        ) : (
                            <DarkModeOutlined aria-hidden="true" />
                        )}
                    </ListItemIcon>

                    <ListItemText>{themeLabel}</ListItemText>
                </MenuItem>
            )}

            <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                    <LogoutOutlined aria-hidden="true" />
                </ListItemIcon>

                <ListItemText>Sair</ListItemText>
            </MenuItem>
        </Menu>
    );
};
