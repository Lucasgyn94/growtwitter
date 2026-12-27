import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserAvatar from "../../components/shared/UserAvatar";
import type { FollowUser } from "../../services/api/endpoints/usersApi";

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

    // Consulta os usuários disponíveis.
    const {
        data: users,
        isLoading: isUsersLoading,
        isFetching: isUsersFetching,
        isError: isUsersError,
        refetch: refetchUsers,
    } = useGetUsersQuery();

    // Consulta os relacionamentos do usuário autenticado.
    const {
        data: followersData,
        isLoading: isFollowersLoading,
        isFetching: isFollowersFetching,
        isError: isFollowersError,
        refetch: refetchFollowers,
    } = useGetFollowersQuery();

    // Mutação para seguir um usuário.
    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    // Mutação para deixar de seguir um usuário.
    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    // Verifica se os relacionamentos estão disponíveis.
    const canManageFollow = Boolean(followersData) && !isFollowersError;

    // Filtra os usuários de acordo com a pesquisa.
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

    // Alterna o relacionamento de seguir/deixar de seguir.
    const handleFollowToggle = async (user: FollowUser) => {
        if (
            !authUser?.id ||
            !followersData ||
            isFollowersError ||
            isActionLoading
        ) {
            return;
        }

        setActionError(null);

        const isFollowing = followersData.followings.some(
            (following) => following.id === user.id,
        );

        try {
            if (isFollowing) {
                await unfollowUser({
                    userId: user.id,
                    currentUserId: authUser.id,
                    user,
                }).unwrap();
            } else {
                await followUser({
                    userId: user.id,
                    currentUserId: authUser.id,
                    user,
                }).unwrap();
            }
        } catch {
            setActionError(
                "Não foi possível atualizar o relacionamento. Tente novamente.",
            );
        }
    };

    // Carregamento inicial das consultas.
    if (isUsersLoading || isFollowersLoading) {
        return (
            <Box
                component="output"
                aria-live="polite"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 5,
                }}
            >
                <CircularProgress aria-label="Carregando usuários" />

                <Typography
                    sx={{
                        position: "absolute",
                        width: 1,
                        height: 1,
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                    }}
                >
                    Carregando usuários...
                </Typography>
            </Box>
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
            {/* Cabeçalho */}
            <Box>
                <Typography
                    component="h1"
                    variant="h5"
                    sx={{ fontWeight: "bold" }}
                >
                    Explorar
                </Typography>

                <Typography color="text.secondary">
                    Descubra pessoas e encontre novos perfis.
                </Typography>
            </Box>

            {/* Pesquisa */}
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
                                <SearchIcon color="action" aria-hidden="true" />
                            </InputAdornment>
                        ),
                    },
                }}
            />

            {/* Erro ao carregar usuários */}
            {isUsersError && (
                <Alert
                    severity="error"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={refetchUsers}
                            disabled={isUsersFetching}
                            startIcon={
                                isUsersFetching ? (
                                    <CircularProgress
                                        size={14}
                                        color="inherit"
                                    />
                                ) : undefined
                            }
                        >
                            {isUsersFetching
                                ? "Tentando..."
                                : "Tentar novamente"}
                        </Button>
                    }
                >
                    Não foi possível carregar os usuários.
                </Alert>
            )}

            {/* Erro ao carregar relacionamentos */}
            {isFollowersError && (
                <Alert
                    severity="error"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={refetchFollowers}
                            disabled={isFollowersFetching}
                            startIcon={
                                isFollowersFetching ? (
                                    <CircularProgress
                                        size={14}
                                        color="inherit"
                                    />
                                ) : undefined
                            }
                        >
                            {isFollowersFetching
                                ? "Tentando..."
                                : "Tentar novamente"}
                        </Button>
                    }
                >
                    Não foi possível verificar os usuários que você segue.
                </Alert>
            )}

            {/* Erro nas operações de relacionamento */}
            {actionError && (
                <Alert severity="error" onClose={() => setActionError(null)}>
                    {actionError}
                </Alert>
            )}

            {/* Atualização em segundo plano */}
            {(isUsersFetching || isFollowersFetching) && (
                <Box
                    component="output"
                    aria-live="polite"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <CircularProgress size={16} />

                    <Typography variant="caption" color="text.secondary">
                        Atualizando informações...
                    </Typography>
                </Box>
            )}

            {/* Lista de usuários */}
            {!isUsersError && users && filteredUsers.length === 0 ? (
                <Alert severity="info">
                    {search.trim()
                        ? "Nenhum usuário corresponde à sua pesquisa."
                        : "Nenhum usuário disponível para explorar."}
                </Alert>
            ) : (
                !isUsersError &&
                filteredUsers.length > 0 && (
                    <Stack spacing={2}>
                        {filteredUsers.map((user) => {
                            const isFollowing =
                                followersData?.followings.some(
                                    (following) => following.id === user.id,
                                ) ?? false;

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
                                            {/* Informações do usuário */}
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

                                                <Box
                                                    sx={{
                                                        flex: 1,
                                                        minWidth: 0,
                                                    }}
                                                >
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

                                            {/* Ações do usuário */}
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
                                                    aria-label={`Ver perfil de ${user.name}`}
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
                                                    disabled={
                                                        !canManageFollow ||
                                                        isActionLoading
                                                    }
                                                    aria-label={
                                                        !canManageFollow
                                                            ? `Ação de seguir ${user.name} indisponível`
                                                            : isFollowing
                                                              ? `Deixar de seguir ${user.name}`
                                                              : `Seguir ${user.name}`
                                                    }
                                                    onClick={() =>
                                                        handleFollowToggle(user)
                                                    }
                                                >
                                                    {!canManageFollow
                                                        ? "Indisponível"
                                                        : isFollowing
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
                )
            )}
        </Stack>
    );
};
