import { useState } from "react";
import { useParams } from "react-router-dom";

import {
    Alert,
    Avatar,
    Box,
    Button,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import { useAppSelector } from "../../app/store/hooks";

import {
    useGetUserQuery,
    useGetFollowersQuery,
    useFollowUserMutation,
    useUnfollowUserMutation,
} from "../../services/api/endpoints/usersApi";

import TweetCard from "../../components/shared/TweetCard";

export const Profile = () => {
    const { userId } = useParams<{ userId: string }>();

    const authUser = useAppSelector((state) => state.auth.user);

    const [actionError, setActionError] = useState<string | null>(null);

    const {
        data: profile,
        isLoading: isProfileLoading,
        isError: isProfileError,
    } = useGetUserQuery(userId ?? "", {
        skip: !authUser?.id || !userId,
    });

    // Consulta seguidores e usuários seguidos.
    const {
        data: followersData,
        isLoading: isFollowersLoading,
        isError: isFollowersError,
    } = useGetFollowersQuery(undefined, {
        skip: !authUser?.id,
    });

    // Segue um usuário.
    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    // Deixa de seguir um usuário.
    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    if (!authUser) {
        return <Alert severity="warning">Usuário não autenticado.</Alert>;
    }

    if (isProfileLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 5,
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isProfileError || !profile) {
        return (
            <Alert severity="error">Não foi possível carregar o perfil.</Alert>
        );
    }

    const isOwnProfile = authUser.id === profile.id;

    const isFollowing =
        followersData?.followings.some((user) => user.id === profile.id) ??
        false;

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    const handleFollowToggle = async () => {
        setActionError(null);

        try {
            if (isFollowing) {
                await unfollowUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                }).unwrap();
            } else {
                await followUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                }).unwrap();
            }
        } catch {
            setActionError(
                "Não foi possível atualizar o relacionamento. Tente novamente.",
            );
        }
    };

    return (
        <Stack spacing={3}>
            <Box sx={{ px: 2, py: 3 }}>
                <Stack spacing={2}>
                    <Avatar
                        src={profile.imageUrl ?? undefined}
                        alt={profile.name}
                        sx={{
                            width: 100,
                            height: 100,
                        }}
                    />

                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                            {profile.name}
                        </Typography>

                        <Typography color="text.secondary">
                            @{profile.username}
                        </Typography>
                    </Box>

                    {/* Estatísticas do perfil */}
                    <Stack
                        direction="row"
                        spacing={3}
                        sx={{
                            flexWrap: "wrap",
                        }}
                        useFlexGap
                    >
                        <Typography color="text.secondary">
                            <Box
                                component="span"
                                sx={{
                                    fontWeight: "bold",
                                    color: "text.primary",
                                }}
                            >
                                {profile.tweets.length}
                            </Box>{" "}
                            {profile.tweets.length === 1 ? "tweet" : "tweets"}
                        </Typography>

                        <Typography color="text.secondary">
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
                                ? "seguidor"
                                : "seguidores"}
                        </Typography>

                        <Typography color="text.secondary">
                            <Box
                                component="span"
                                sx={{
                                    fontWeight: "bold",
                                    color: "text.primary",
                                }}
                            >
                                {profile.following.length}
                            </Box>{" "}
                            seguindo
                        </Typography>
                    </Stack>

                    {!isOwnProfile && (
                        <Box>
                            {isFollowersLoading ? (
                                <CircularProgress size={24} />
                            ) : isFollowersError ? (
                                <Alert severity="error">
                                    Não foi possível carregar seus
                                    relacionamentos.
                                </Alert>
                            ) : (
                                <Button
                                    variant={
                                        isFollowing ? "outlined" : "contained"
                                    }
                                    onClick={handleFollowToggle}
                                    disabled={isActionLoading}
                                >
                                    {isActionLoading ? (
                                        <CircularProgress
                                            size={20}
                                            color="inherit"
                                        />
                                    ) : isFollowing ? (
                                        "Deixar de seguir"
                                    ) : (
                                        "Seguir"
                                    )}
                                </Button>
                            )}
                        </Box>
                    )}

                    {actionError && (
                        <Alert severity="error">{actionError}</Alert>
                    )}
                </Stack>
            </Box>

            <Divider />

            <Stack spacing={0}>
                {profile.tweets.length === 0 ? (
                    <Box sx={{ px: 2, py: 4 }}>
                        <Typography
                            sx={{ textAlign: "center" }}
                            color="text.secondary"
                        >
                            Este usuário ainda não publicou nenhum tweet.
                        </Typography>
                    </Box>
                ) : (
                    profile.tweets.map((tweet) => (
                        <TweetCard key={tweet.id} tweet={tweet} />
                    ))
                )}
            </Stack>
        </Stack>
    );
};
