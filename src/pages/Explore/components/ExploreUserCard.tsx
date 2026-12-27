import { Box, Button, Stack, Typography } from "@mui/material";

import UserAvatar from "../../../components/shared/UserAvatar";

import type { FollowUser } from "../../../services/api/endpoints/usersApi";

interface ExploreUserCardProps {
    user: FollowUser;
    isFollowing: boolean;
    canManageFollow: boolean;
    isActionLoading: boolean;
    onViewProfile: (userId: string) => void;
    onFollowToggle: (user: FollowUser) => void;
}

export const ExploreUserCard = ({
    user,
    isFollowing,
    canManageFollow,
    isActionLoading,
    onViewProfile,
    onFollowToggle,
}: ExploreUserCardProps) => {
    return (
        <Box
            component="li"
            sx={{
                display: "flex",
                flexDirection: {
                    xs: "column",
                    sm: "row",
                },
                alignItems: {
                    xs: "stretch",
                    sm: "center",
                },
                gap: 1.5,
                px: 2,
                py: 2,
                borderBottom: 1,
                borderColor: "divider",
                transition: "background-color 150ms ease",

                "&:hover": {
                    backgroundColor: "action.hover",
                },
            }}
        >
            {/* Informações do usuário */}
            <Stack
                direction="row"
                spacing={1.5}
                sx={{
                    alignItems: "center",
                    minWidth: 0,
                    flex: 1,
                }}
            >
                <UserAvatar
                    src={user.imageUrl}
                    name={user.name}
                    sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                    }}
                />

                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0,
                    }}
                >
                    <Typography
                        component="p"
                        noWrap
                        sx={{
                            fontWeight: "bold",
                            lineHeight: 1.4,
                        }}
                    >
                        {user.name}
                    </Typography>

                    <Typography
                        component="p"
                        variant="body2"
                        color="text.secondary"
                        noWrap
                    >
                        @{user.username}
                    </Typography>
                </Box>
            </Stack>

            {/* Ações do usuário */}
            <Stack
                direction="row"
                spacing={1}
                sx={{
                    flexShrink: 0,
                    justifyContent: "flex-end",
                    flexWrap: "wrap",
                    rowGap: 1,

                    "& .MuiButton-root": {
                        borderRadius: 999,
                        textTransform: "none",
                        fontWeight: "bold",
                        minHeight: 36,
                        px: 2,

                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: 2,
                        },
                    },
                }}
            >
                <Button
                    variant="outlined"
                    size="small"
                    aria-label={`Ver perfil de ${user.name}`}
                    onClick={() => onViewProfile(user.id)}
                >
                    Perfil
                </Button>

                <Button
                    variant={isFollowing ? "outlined" : "contained"}
                    size="small"
                    disableElevation
                    disabled={!canManageFollow || isActionLoading}
                    aria-label={
                        !canManageFollow
                            ? `Ação de seguir ${user.name} indisponível`
                            : isFollowing
                              ? `Deixar de seguir ${user.name}`
                              : `Seguir ${user.name}`
                    }
                    onClick={() => onFollowToggle(user)}
                    sx={{
                        minWidth: 100,
                    }}
                >
                    {!canManageFollow
                        ? "Indisponível"
                        : isFollowing
                          ? "Seguindo"
                          : "Seguir"}
                </Button>
            </Stack>
        </Box>
    );
};
