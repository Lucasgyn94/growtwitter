import { useMemo, useState } from "react";
import type { SyntheticEvent } from "react";
import { useParams } from "react-router-dom";
import UserAvatar from "../../components/shared/UserAvatar";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Divider,
    Stack,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";

import { useAppSelector } from "../../app/store/hooks";

import {
    useGetUserQuery,
    useGetFollowersQuery,
    useFollowUserMutation,
    useUnfollowUserMutation,
} from "../../services/api/endpoints/usersApi";

import { useGetForYouFeedQuery } from "../../services/api/endpoints/tweetsApi";

import TweetCard from "../../components/shared/TweetCard";

export const Profile = () => {
    const { userId } = useParams<{ userId: string }>();

    const authUser = useAppSelector((state) => state.auth.user);

    const [activeTab, setActiveTab] = useState(0);
    const [actionError, setActionError] = useState<string | null>(null);

    const {
        data: profile,
        isLoading: isProfileLoading,
        isError: isProfileError,
    } = useGetUserQuery(userId ?? "", {
        skip: !authUser?.id || !userId,
    });

    const {
        data: followersData,
        isLoading: isFollowersLoading,
        isError: isFollowersError,
    } = useGetFollowersQuery(undefined, {
        skip: !authUser?.id,
    });

    const {
        data: allTweets,
        isLoading: isActivityLoading,
        isError: isActivityError,
    } = useGetForYouFeedQuery(undefined, {
        skip: activeTab !== 1 && activeTab !== 3,
    });

    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const isOwnProfile = authUser?.id === profile?.id;

    const isFollowing =
        followersData?.followings.some((user) => user.id === profile?.id) ??
        false;

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    const handleFollowToggle = async () => {
        if (!profile || !authUser || isActionLoading) return;

        setActionError(null);

        try {
            if (isFollowing) {
                await unfollowUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                    user: profile,
                }).unwrap();
            } else {
                await followUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                    user: profile,
                }).unwrap();
            }
        } catch {
            setActionError(
                "Não foi possível atualizar o relacionamento. Tente novamente.",
            );
        }
    };

    const userReplies = useMemo(() => {
        if (!allTweets || !profile) return [];

        return allTweets
            .flatMap((tweet) =>
                tweet.replies
                    .filter((reply) => reply.author.id === profile.id)
                    .map((reply) => ({
                        ...reply,
                        originalTweet: tweet,
                    })),
            )
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            );
    }, [allTweets, profile]);

    const likedTweets = useMemo(() => {
        if (!allTweets || !profile) return [];

        return allTweets
            .filter((tweet) =>
                tweet.likes.some((like) => like.author.id === profile.id),
            )
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            );
    }, [allTweets, profile]);

    if (!authUser) {
        return <Alert severity="warning">Usuário não autenticado.</Alert>;
    }

    if (isProfileLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isProfileError || !profile) {
        return (
            <Alert severity="error">Não foi possível carregar o perfil.</Alert>
        );
    }

    const formatDate = (date: string) =>
        new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(new Date(date));

    const renderReplies = () => {
        if (isActivityLoading) {
            return (
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            );
        }

        if (isActivityError) {
            return (
                <Alert severity="error" sx={{ m: 2 }}>
                    Não foi possível carregar as respostas.
                </Alert>
            );
        }

        if (userReplies.length === 0) {
            return (
                <Box sx={{ px: 3, py: 3, textAlign: "center" }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                        {isOwnProfile
                            ? "Você ainda não respondeu a nenhum tweet"
                            : "Este usuário ainda não respondeu a nenhum tweet"}
                    </Typography>

                    <Typography color="text.secondary">
                        Quando houver respostas, elas serão exibidas aqui.
                    </Typography>
                </Box>
            );
        }

        return userReplies.map((reply) => (
            <Box
                key={reply.id}
                sx={{
                    display: "flex",
                    gap: 2,
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                <UserAvatar
                    src={reply.author.imageUrl}
                    name={reply.author.name}
                    sx={{ width: 48, height: 48 }}
                />

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            flexWrap: "wrap",
                            alignItems: "center",
                        }}
                    >
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: "bold" }}
                        >
                            {reply.author.name}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            @{reply.author.username} ·{" "}
                            {formatDate(reply.createdAt)}
                        </Typography>
                    </Stack>

                    <Typography sx={{ mt: 1, overflowWrap: "anywhere" }}>
                        {reply.content}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mt: 1 }}
                    >
                        Em resposta a @{reply.originalTweet.author.username}
                    </Typography>
                </Box>
            </Box>
        ));
    };

    const renderMedia = () => (
        <Box sx={{ px: 3, py: 3, textAlign: "center" }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                Luzes, câmera... anexos!
            </Typography>

            <Typography color="text.secondary">
                Quando você enviar Tweets com fotos ou vídeos, eles serão
                exibidos aqui.
            </Typography>
        </Box>
    );

    const renderLikes = () => {
        if (isActivityLoading) {
            return (
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            );
        }

        if (isActivityError) {
            return (
                <Alert severity="error" sx={{ m: 2 }}>
                    Não foi possível carregar as curtidas.
                </Alert>
            );
        }

        if (likedTweets.length === 0) {
            return (
                <Box sx={{ px: 3, py: 3, textAlign: "center" }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                        {isOwnProfile
                            ? "Você ainda não tem nenhuma curtida"
                            : "Este usuário ainda não tem nenhuma curtida"}
                    </Typography>

                    <Typography color="text.secondary">
                        Toque no coração em qualquer Tweet para demonstrar
                        afeto. Quando você realizar essa ação, o resultado
                        aparece aqui.
                    </Typography>
                </Box>
            );
        }

        return likedTweets.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} />
        ));
    };

    return (
        <Stack spacing={0}>
            {/* Cabeçalho do perfil */}
            <Box sx={{ px: 2, py: 3 }}>
                <Stack spacing={2}>
                    <UserAvatar
                        src={profile.imageUrl}
                        name={profile.name}
                        sx={{ width: 84, height: 84 }}
                    />

                    <Box>
                        <Typography
                            component="h1"
                            variant="h5"
                            sx={{ fontWeight: "bold" }}
                        >
                            {profile.name}
                        </Typography>

                        <Typography color="text.secondary">
                            @{profile.username}
                        </Typography>
                    </Box>

                    <Stack
                        direction="row"
                        spacing={2}
                        useFlexGap
                        sx={{ flexWrap: "wrap" }}
                    >
                        <Typography>
                            <Typography
                                component="span"
                                sx={{ fontWeight: "bold" }}
                            >
                                {profile.tweets.length}
                            </Typography>{" "}
                            {profile.tweets.length === 1 ? "tweet" : "tweets"}
                        </Typography>

                        <Typography>
                            <Typography
                                component="span"
                                sx={{ fontWeight: "bold" }}
                            >
                                {profile.followers.length}
                            </Typography>{" "}
                            {profile.followers.length === 1
                                ? "seguidor"
                                : "seguidores"}
                        </Typography>

                        <Typography>
                            <Typography
                                component="span"
                                sx={{ fontWeight: "bold" }}
                            >
                                {profile.following.length}
                            </Typography>{" "}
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

            {/* Abas do perfil */}
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                aria-label="Abas do perfil"
                sx={{
                    minHeight: 48,
                    "& .MuiTab-root": {
                        minWidth: 0,
                        flex: 1,
                        px: {
                            xs: 0.25,
                            sm: 2,
                        },
                        fontSize: {
                            xs: "0.65rem",
                            sm: "0.875rem",
                        },
                        whiteSpace: "nowrap",
                    },
                }}
            >
                <Tab label="Tweets" />
                <Tab label="Respostas" />
                <Tab label="Mídia" />
                <Tab label="Curtidas" />
            </Tabs>

            <Divider />

            {/* Conteúdo da aba selecionada */}
            {activeTab === 0 && (
                <Stack spacing={0}>
                    {profile.tweets.length === 0 ? (
                        <Box sx={{ px: 3, py: 3, textAlign: "center" }}>
                            <Typography
                                variant="h5"
                                sx={{ fontWeight: "bold", mb: 1 }}
                            >
                                Ainda não fez nenhum growtweet?
                            </Typography>

                            <Typography color="text.secondary">
                                Não esqueça! Para que as pessoas possam
                                interagir com as suas publicações, você
                                precisa... publicar.
                            </Typography>
                        </Box>
                    ) : (
                        profile.tweets.map((tweet) => (
                            <TweetCard key={tweet.id} tweet={tweet} />
                        ))
                    )}
                </Stack>
            )}

            {activeTab === 1 && renderReplies()}

            {activeTab === 2 && renderMedia()}

            {activeTab === 3 && renderLikes()}
        </Stack>
    );
};
