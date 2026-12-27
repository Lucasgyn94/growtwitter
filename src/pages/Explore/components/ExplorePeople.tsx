import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import { useAppSelector } from "../../../app/store/hooks";

import type { FollowUser } from "../../../services/api/endpoints/usersApi";

import {
    useFollowUserMutation,
    useGetFollowersQuery,
    useGetUsersQuery,
    useUnfollowUserMutation,
} from "../../../services/api/endpoints/usersApi";

import { ExploreUserCard } from "./ExploreUserCard";

export const ExplorePeople = () => {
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

    // Mutações de relacionamento.
    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    const isLoading = isUsersLoading || isFollowersLoading;

    const isFetching = isUsersFetching || isFollowersFetching;

    const canManageFollow =
        Boolean(authUser?.id) && Boolean(followersData) && !isFollowersError;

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

    // Navega até o perfil selecionado.
    const handleViewProfile = (userId: string) => {
        navigate(`/profile/${userId}`);
    };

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

    return (
        <Box aria-busy={isLoading || isFetching}>
            {/* Campo de pesquisa */}
            <Box
                sx={{
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                <TextField
                    fullWidth
                    size="small"
                    placeholder="Buscar por nome ou username"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    slotProps={{
                        htmlInput: {
                            "aria-label":
                                "Buscar usuários por nome ou nome de usuário",
                        },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon
                                        color="action"
                                        aria-hidden="true"
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            minHeight: 44,
                            borderRadius: 999,
                            backgroundColor: "action.hover",

                            "& fieldset": {
                                borderColor: "transparent",
                            },

                            "&:hover fieldset": {
                                borderColor: "divider",
                            },

                            "&.Mui-focused": {
                                backgroundColor: "background.default",
                            },

                            "&.Mui-focused fieldset": {
                                borderColor: "primary.main",
                            },
                        },

                        "& .MuiInputBase-input": {
                            fontSize: "0.9375rem",
                        },
                    }}
                />
            </Box>

            {/* Carregamento inicial */}
            {isLoading && (
                <Box
                    component="output"
                    aria-live="polite"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2,
                        py: 5,
                    }}
                >
                    <CircularProgress aria-hidden="true" />

                    <Typography variant="body2" color="text.secondary">
                        Carregando usuários...
                    </Typography>
                </Box>
            )}

            {/* Mensagens de erro e atualização */}
            {!isLoading && (
                <Stack
                    spacing={1.5}
                    sx={{
                        "& > *:first-of-type": {
                            mt: 2,
                        },
                        "& > *:last-child": {
                            mb: 2,
                        },
                        px: 2,
                    }}
                >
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
                                                aria-hidden="true"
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
                                                aria-hidden="true"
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
                            Não foi possível verificar os usuários que você
                            segue.
                        </Alert>
                    )}

                    {actionError && (
                        <Alert
                            severity="error"
                            onClose={() => setActionError(null)}
                        >
                            {actionError}
                        </Alert>
                    )}

                    {isFetching && (
                        <Box
                            component="output"
                            aria-live="polite"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                            }}
                        >
                            <CircularProgress size={16} aria-hidden="true" />

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Atualizando informações...
                            </Typography>
                        </Box>
                    )}
                </Stack>
            )}

            {/* Estado vazio */}
            {!isLoading &&
                !isUsersError &&
                users &&
                filteredUsers.length === 0 && (
                    <Box
                        sx={{
                            px: 3,
                            py: 6,
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            component="h2"
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                mb: 1,
                            }}
                        >
                            Nenhum usuário encontrado
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            {search.trim()
                                ? "Nenhum usuário corresponde à sua pesquisa."
                                : "Nenhum usuário disponível para explorar."}
                        </Typography>
                    </Box>
                )}

            {/* Lista de usuários */}
            {!isLoading && !isUsersError && filteredUsers.length > 0 && (
                <Box
                    component="ul"
                    aria-label="Usuários encontrados"
                    sx={{
                        listStyle: "none",
                        m: 0,
                        p: 0,
                    }}
                >
                    {filteredUsers.map((user) => {
                        const isFollowing =
                            followersData?.followings.some(
                                (following) => following.id === user.id,
                            ) ?? false;

                        return (
                            <ExploreUserCard
                                key={user.id}
                                user={user}
                                isFollowing={isFollowing}
                                canManageFollow={canManageFollow}
                                isActionLoading={isActionLoading}
                                onViewProfile={handleViewProfile}
                                onFollowToggle={handleFollowToggle}
                            />
                        );
                    })}
                </Box>
            )}
        </Box>
    );
};
