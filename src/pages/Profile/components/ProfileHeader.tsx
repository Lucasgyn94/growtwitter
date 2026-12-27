import { Box, Button, IconButton, Stack, Typography } from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

import UserAvatar from "../../../components/shared/UserAvatar";

import type { UserProfile } from "../../../services/api/endpoints/usersApi";

interface ProfileHeaderProps {
    profile: UserProfile;
    isOwnProfile: boolean;
    isFollowing: boolean;
    isFollowLoading: boolean;
    canManageFollow: boolean;
    onBack: () => void;
    onFollowToggle: () => void;
}

const formatJoinedDate = (value: string): string | null => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return new Intl.DateTimeFormat("pt-BR", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
};

export const ProfileHeader = ({
    profile,
    isOwnProfile,
    isFollowing,
    isFollowLoading,
    canManageFollow,
    onBack,
    onFollowToggle,
}: ProfileHeaderProps) => {
    const tweetCount = profile.tweets.length;

    const joinedDate = formatJoinedDate(profile.createdAt);

    return (
        <Box component="header">
            {/* Cabeçalho superior */}
            <Stack
                direction="row"
                spacing={2}
                sx={{
                    alignItems: "center",
                    px: 2,
                    py: 1.5,
                }}
            >
                <IconButton
                    aria-label="Voltar à página anterior"
                    onClick={onBack}
                    sx={{
                        color: "text.primary",
                        width: 40,
                        height: 40,
                    }}
                >
                    <ArrowBackIcon />
                </IconButton>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                        component="h1"
                        variant="h6"
                        noWrap
                        sx={{
                            fontWeight: "bold",
                            lineHeight: 1.3,
                        }}
                    >
                        {profile.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        {tweetCount} {tweetCount === 1 ? "tweet" : "tweets"}
                    </Typography>
                </Box>
            </Stack>

            {/* Área de capa */}
            <Box
                aria-hidden="true"
                sx={{
                    height: {
                        xs: 140,
                        sm: 180,
                    },
                    backgroundColor: (theme) =>
                        theme.palette.mode === "dark" ? "grey.800" : "grey.400",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <ImageOutlinedIcon
                    sx={{
                        fontSize: {
                            xs: 48,
                            sm: 64,
                        },
                        color: (theme) =>
                            theme.palette.mode === "dark"
                                ? "grey.600"
                                : "grey.300",
                    }}
                />
            </Box>

            {/* Informações do perfil */}
            <Box sx={{ px: 2, pb: 2 }}>
                {/* Avatar e ações */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 2,
                        mb: 1.5,
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            mt: {
                                xs: "-44px",
                                sm: "-56px",
                            },
                            flexShrink: 0,
                        }}
                    >
                        <UserAvatar
                            src={profile.imageUrl}
                            name={profile.name}
                            sx={{
                                width: {
                                    xs: 88,
                                    sm: 112,
                                },
                                height: {
                                    xs: 88,
                                    sm: 112,
                                },
                                border: "4px solid",
                                borderColor: "background.default",
                                backgroundColor: "background.paper",
                                color: "text.primary",
                                fontSize: {
                                    xs: "2rem",
                                    sm: "2.5rem",
                                },
                            }}
                        />
                    </Box>

                    {!isOwnProfile && (
                        <Button
                            variant={isFollowing ? "outlined" : "contained"}
                            disableElevation
                            disabled={!canManageFollow || isFollowLoading}
                            onClick={onFollowToggle}
                            aria-label={
                                isFollowing
                                    ? `Deixar de seguir ${profile.name}`
                                    : `Seguir ${profile.name}`
                            }
                            sx={{
                                minWidth: 112,
                                minHeight: 36,
                                borderRadius: 999,
                                textTransform: "none",
                                fontWeight: "bold",
                                flexShrink: 0,
                            }}
                        >
                            {isFollowLoading
                                ? "Aguarde..."
                                : isFollowing
                                  ? "Seguindo"
                                  : "Seguir"}
                        </Button>
                    )}
                </Box>

                {/* Identidade do usuário */}
                <Typography
                    component="p"
                    variant="h5"
                    sx={{
                        fontWeight: "bold",
                        lineHeight: 1.3,
                        overflowWrap: "anywhere",
                    }}
                >
                    {profile.name}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ overflowWrap: "anywhere" }}
                >
                    @{profile.username}
                </Typography>

                {/* Data de ingresso */}
                {joinedDate && (
                    <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{
                            alignItems: "center",
                            mt: 2,
                        }}
                    >
                        <CalendarMonthOutlinedIcon
                            aria-hidden="true"
                            sx={{
                                fontSize: 18,
                                color: "text.secondary",
                            }}
                        />

                        <Typography variant="body2" color="text.secondary">
                            Ingressou em {joinedDate}
                        </Typography>
                    </Stack>
                )}

                {/* Contadores de relacionamento */}
                <Stack
                    direction="row"
                    useFlexGap
                    spacing={2}
                    sx={{
                        flexWrap: "wrap",
                        mt: 1.5,
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        <Box
                            component="span"
                            sx={{
                                fontWeight: "bold",
                                color: "text.primary",
                            }}
                        >
                            {profile.following.length}
                        </Box>{" "}
                        Seguindo
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        <Box
                            component="span"
                            sx={{
                                fontWeight: "bold",
                                color: "text.primary",
                            }}
                        >
                            {profile.followers.length}
                        </Box>{" "}
                        {profile.followers.length === 1
                            ? "Seguidor"
                            : "Seguidores"}
                    </Typography>
                </Stack>
            </Box>
        </Box>
    );
};
