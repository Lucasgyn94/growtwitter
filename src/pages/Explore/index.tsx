
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserAvatar from "../../components/shared/UserAvatar";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import { useAppSelector } from "../../app/store/hooks";
import {
    useFollowUserMutation,
    useGetFollowersQuery,
    useGetUsersQuery,
    useUnfollowUserMutation,
} from "../../services/api/endpoints/usersApi";

export const Explore = () => {
    const navigate = useNavigate();

    const authUser = useAppSelector((state) => state.auth.user);

    const [search, setSearch] = useState("");
    const [actionError, setActionError] = useState<string | null>(null);

    const {
        data: users,
        isLoading: isUsersLoading,
        isError: isUsersError,
    } = useGetUsersQuery();

    const {
        data: followersData,
        isLoading: isFollowersLoading,
        isError: isFollowersError,
    } = useGetFollowersQuery();

    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    const filteredUsers = useMemo(() => {
        if (!users) {
            return [];
        }

        const normalizedSearch = search.trim().toLowerCase();
        const normalizedUsernameSearch = normalizedSearch.replace(/^@+/, "");

        return users.filter((user) => {
            const isNotCurrentUser = user.id !== authUser?.id;

            const matchesSearch =
                user.name.toLowerCase().includes(normalizedSearch) ||
                user.username.toLowerCase().includes(normalizedUsernameSearch);

            return isNotCurrentUser && matchesSearch;
        });
    }, [users, search, authUser?.id]);

    const handleFollowToggle = async (userId: string) => {
        if (!authUser?.id || !followersData || isActionLoading) {
            return;
        }

        setActionError(null);

        const isFollowing = followersData.followings.some(
            (user) => user.id === userId,
        );

        try {
            if (isFollowing) {
                await unfollowUser({
                    userId,
                    currentUserId: authUser.id,
                }).unwrap();
            } else {
                await followUser({
                    userId,
                    currentUserId: authUser.id,
                }).unwrap();
            }
        } catch {
            setActionError(
                "Não foi possível atualizar o relacionamento. Tente novamente.",
            );
        }
    };

    if (isUsersLoading || isFollowersLoading) {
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

    if (isUsersError) {
        return (
            <Alert severity="error" sx={{ m: 2 }}>
                Não foi possível carregar os usuários. Tente novamente.
            </Alert>
        );
    }

    if (isFollowersError || !followersData) {
        return (
            <Alert severity="error" sx={{ m: 2 }}>
                Não foi possível verificar os usuários que você segue.
                Tente novamente mais tarde.
            </Alert>
        );
    }

    return (
        <Stack
            spacing={{ xs: 2, sm: 3 }}
            sx={{
                p: { xs: 2, sm: 3 },
                width: "100%",
                boxSizing: "border-box",
            }}
        >
            <Box>
                <Typography
                    component="h1"
                    variant="h5"
                    sx={{ fontWeight: "bold" }}>
                    Explorar
                </Typography>

                <Typography color="text.secondary">
                    Descubra pessoas e encontre novos perfis.
                </Typography>
            </Box>

            <TextField
                fullWidth
                size="small"
                placeholder="Buscar por nome ou username"
                aria-label="Buscar usuários por nome ou nome de usuário"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    },
                }}
            />

            {actionError && (
                <Alert severity="error" onClose={() => setActionError(null)}>
                    {actionError}
                </Alert>
            )}

            {filteredUsers.length === 0 ? (
                <Alert severity="info">
                    {search.trim()
                        ? "Nenhum usuário corresponde à sua pesquisa."
                        : "Nenhum usuário disponível para explorar."}
                </Alert>
            ) : (
                <Stack spacing={2}>
                    {filteredUsers.map((user) => {
                        const isFollowing = followersData.followings.some(
                            (following) => following.id === user.id,
                        );

                        return (
                            <Card
                                key={user.id}
                                variant="outlined"
                                sx={{ width: "100%" }}
                            >
                                <CardContent
                                    sx={{
                                        p: { xs: 1.5, sm: 2 },
                                        "&:last-child": {
                                            pb: { xs: 1.5, sm: 2 },
                                        },
                                    }}
                                >
                                    <Stack
                                        direction={{
                                            xs: "column",
                                            sm: "row",
                                        }}
                                        spacing={2}
                                        sx={{
                                            alignItems: {
                                                xs: "stretch",
                                                sm: "center",
                                            },
                                        }}
                                    >
                                        <Stack
                                            direction="row"
                                            spacing={2}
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
                                                    width: 52,
                                                    height: 52,
                                                    flexShrink: 0,
                                                }}
                                            />

                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                <Typography
                                                    sx={{
                                                        fontWeight: "bold",
                                                    }}
                                                    noWrap
                                                >
                                                    {user.name}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    noWrap
                                                >
                                                    @{user.username}
                                                </Typography>
                                            </Box>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            sx={{
                                                width: {
                                                    xs: "100%",
                                                    sm: "auto",
                                                },
                                                justifyContent: "flex-end",
                                            }}
                                        >
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() =>
                                                    navigate(
                                                        `/profile/${user.id}`,
                                                    )
                                                }
                                            >
                                                Perfil
                                            </Button>

                                            <Button
                                                variant={
                                                    isFollowing
                                                        ? "outlined"
                                                        : "contained"
                                                }
                                                size="small"
                                                disabled={isActionLoading}
                                                onClick={() =>
                                                    handleFollowToggle(user.id)
                                                }
                                            >
                                                {isFollowing
                                                    ? "Seguindo"
                                                    : "Seguir"}
                                            </Button>
                                        </Stack>
                                    </Stack>
                                </CardContent>
                            </Card>
                        );
                    })}
                </Stack>
            )}
        </Stack>
    );
};
