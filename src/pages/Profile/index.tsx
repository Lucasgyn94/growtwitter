
import {
    Alert,
    Avatar,
    Box,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import { useAppSelector } from "../../app/store/hooks";
import { useGetUserQuery } from "../../services/api/endpoints/usersApi";
import TweetCard from "../../components/shared/TweetCard";

export const Profile = () => {
    const authUser = useAppSelector((state) => state.auth.user);

    const {
        data: profile,
        isLoading,
        isError,
    } = useGetUserQuery(authUser?.id ?? "", {
        skip: !authUser?.id,
    });

    if (!authUser) {
        return (
            <Alert severity="warning">
                Usuário não autenticado.
            </Alert>
        );
    }

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 5
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !profile) {
        return (
            <Alert severity="error">
                Não foi possível carregar o perfil.
            </Alert>
        );
    }

    return (
        <Stack spacing={3}>
            <Box sx={{px: 2, py: 3}}>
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
                        <Typography variant="h5" sx={{fontWeight: "bold"}}>
                            {profile.name}
                        </Typography>

                        <Typography color="text.secondary">
                            @{profile.username}
                        </Typography>
                    </Box>

                    <Typography color="text.secondary">
                        {profile.tweets.length}{" "}
                        {profile.tweets.length === 1
                            ? "tweet"
                            : "tweets"}
                    </Typography>
                </Stack>
            </Box>

            <Divider />

            <Stack spacing={0}>
                {profile.tweets.length === 0 ? (
                    <Box sx={{px: 2, py: 4}}>
                        <Typography
                            sx={{textAlign: "center"}}
                            color="text.secondary"
                        >
                            Você ainda não publicou nenhum tweet.
                        </Typography>
                    </Box>
                ) : (
                    profile.tweets.map((tweet) => (
                        <TweetCard
                            key={tweet.id}
                            tweet={tweet}
                        />
                    ))
                )}
            </Stack>
        </Stack>
    );
};
