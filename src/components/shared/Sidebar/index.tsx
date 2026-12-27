import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import HomeOutlined from "@mui/icons-material/HomeOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import Tag from "@mui/icons-material/Tag";
import EditOutlined from "@mui/icons-material/EditOutlined";

import { NavLink } from "react-router-dom";

import { useAppSelector } from "../../../app/store/hooks";
import { SidebarAccount } from "./SidebarAccount";

import { visuallyHidden } from "@mui/utils";

interface SidebarProps {
    onLogout: () => void;
    onCreateTweet: () => void;
}

export const Sidebar = ({ onLogout, onCreateTweet }: SidebarProps) => {
    const user = useAppSelector((state) => state.auth.user);

    const navigationItems = [
        {
            label: "Página Inicial",
            path: "/",
            icon: <HomeOutlined aria-hidden="true" />,
        },
        {
            label: "Explorar",
            path: "/explore",
            icon: <Tag aria-hidden="true" />,
        },
        {
            label: "Perfil",
            path: user ? `/profile/${user.id}` : "/",
            icon: <PersonOutlined aria-hidden="true" />,
        },
    ];

    return (
        <Box
            component="aside"
            aria-label="Barra lateral"
            sx={{
                width: {
                    xs: 0,
                    sm: 72,
                    md: 220,
                    lg: 250,
                },
                height: "100vh",
                position: "sticky",
                top: 0,
                alignSelf: "flex-start",
                flexShrink: 0,
                display: {
                    xs: "none",
                    sm: "flex",
                },
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
                borderRight: 1,
                borderColor: "divider",
                px: {
                    sm: 1,
                    md: 1.5,
                    lg: 2,
                },
                py: 2,
                overflowY: "auto",
            }}
        >
            <Box>
                {/* Logotipo */}
                <Typography
                    component="p"
                    variant="h6"
                    sx={{
                        fontWeight: "bold",
                        mb: 2,
                        textAlign: {
                            sm: "center",
                            md: "left",
                        },
                    }}
                >
                    <Box component="span" sx={visuallyHidden}>
                        Growtwitter
                    </Box>

                    <Box
                        component="span"
                        aria-hidden="true"
                        sx={{
                            display: {
                                sm: "none",
                                md: "inline",
                            },
                        }}
                    >
                        grow
                    </Box>

                    <Box
                        component="span"
                        aria-hidden="true"
                        sx={{ color: "primary.main" }}
                    >
                        <Box
                            component="span"
                            sx={{
                                display: {
                                    sm: "none",
                                    md: "inline",
                                },
                            }}
                        >
                            tweet
                        </Box>

                        <Box
                            component="span"
                            sx={{
                                display: {
                                    xs: "none",
                                    sm: "inline",
                                    md: "none",
                                },
                            }}
                        >
                            g
                        </Box>
                    </Box>
                </Typography>

                {/* Navegação principal */}
                <Stack
                    component="nav"
                    aria-label="Navegação principal"
                    spacing={0.5}
                >
                    {navigationItems.map((item) => (
                        <Tooltip
                            key={item.label}
                            title={item.label}
                            placement="right"
                        >
                            <Button
                                component={NavLink}
                                to={item.path}
                                end={item.path === "/"}
                                startIcon={item.icon}
                                aria-label={item.label}
                                sx={{
                                    minWidth: {
                                        sm: 48,
                                        md: "auto",
                                    },
                                    width: {
                                        sm: 48,
                                        md: "100%",
                                    },
                                    height: 44,
                                    mx: "auto",
                                    justifyContent: {
                                        sm: "center",
                                        md: "flex-start",
                                    },
                                    borderRadius: 5,
                                    color: "text.primary",
                                    textTransform: "none",
                                    fontWeight: 400,
                                    "& .MuiButton-startIcon": {
                                        mr: {
                                            sm: 0,
                                            md: 1.5,
                                        },
                                        ml: 0,

                                        "& > svg": {
                                            fontSize: 22,
                                        },
                                    },
                                    transition: (theme) =>
                                        theme.transitions.create(
                                            ["background-color", "color"],
                                            {
                                                duration:
                                                    theme.transitions.duration
                                                        .shortest,
                                            },
                                        ),

                                    "&:hover": {
                                        backgroundColor: "action.hover",
                                    },

                                    "&.active": {
                                        fontWeight: "bold",
                                        backgroundColor: "action.selected",

                                        "&:hover": {
                                            backgroundColor: "action.selected",
                                        },
                                    },
                                    "&:focus-visible": {
                                        outline: "2px solid",
                                        outlineColor: "primary.main",
                                        outlineOffset: 2,
                                    },
                                }}
                            >
                                <Box
                                    component="span"
                                    sx={{
                                        display: {
                                            sm: "none",
                                            md: "inline",
                                        },
                                    }}
                                >
                                    {item.label}
                                </Box>
                            </Button>
                        </Tooltip>
                    ))}
                </Stack>

                {/* Publicação */}
                <Tooltip title="Tweetar" placement="right">
                    <Button
                        variant="contained"
                        disableElevation
                        fullWidth
                        onClick={onCreateTweet}
                        aria-label="Tweetar"
                        sx={{
                            mt: 2,
                            minWidth: {
                                sm: 48,
                                md: "auto",
                            },
                            width: {
                                sm: 48,
                                md: "100%",
                            },
                            height: 44,
                            borderRadius: 5,
                            textTransform: "none",
                            display: "flex",
                            mx: "auto",
                            "&:focus-visible": {
                                outline: "2px solid",
                                outlineColor: "primary.main",
                                outlineOffset: 2,
                            },
                            fontWeight: 700,
                        }}
                    >
                        <Box
                            component="span"
                            sx={{
                                display: {
                                    sm: "none",
                                    md: "inline",
                                },
                            }}
                        >
                            Tweetar
                        </Box>

                        <EditOutlined
                            aria-hidden="true"
                            sx={{
                                display: {
                                    xs: "none",
                                    sm: "block",
                                    md: "none",
                                },
                            }}
                        />
                    </Button>
                </Tooltip>
            </Box>

            {/* Perfil e opções de conta */}
            <SidebarAccount onLogout={onLogout} />
        </Box>
    );
};
