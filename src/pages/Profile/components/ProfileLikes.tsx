import type { ComponentProps } from "react";

import { Alert, Box, CircularProgress, Stack } from "@mui/material";

import TweetCard from "../../../components/shared/TweetCard";

import { ProfileEmptyState } from "./ProfileEmptyState";

type Tweet = ComponentProps<typeof TweetCard>["tweet"];

interface ProfileLikesProps {
    tweets: Tweet[];
    isOwnProfile: boolean;
    isLoading: boolean;
    isError: boolean;
}

export function ProfileLikes({
    tweets,
    isOwnProfile,
    isLoading,
    isError,
}: ProfileLikesProps) {
    if (isLoading) {
        return (
            <Box
                component="output"
                aria-label="Carregando curtidas"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 5,
                }}
            >
                <CircularProgress size={32} />
            </Box>
        );
    }

    if (isError) {
        return (
            <Alert severity="error" sx={{ m: 2 }}>
                Não foi possível carregar as curtidas.
            </Alert>
        );
    }

    if (tweets.length === 0) {
        return (
            <ProfileEmptyState
                title={
                    isOwnProfile
                        ? "Você ainda não tem nenhuma curtida"
                        : "Nenhuma curtida por aqui"
                }
                description={
                    isOwnProfile
                        ? "Toque no coração de uma publicação para demonstrar que gostou dela. Suas curtidas serão exibidas aqui."
                        : "As publicações curtidas por este usuário serão exibidas aqui."
                }
            />
        );
    }

    return (
        <Stack spacing={0}>
            {tweets.map((tweet) => (
                <TweetCard key={tweet.id} tweet={tweet} />
            ))}
        </Stack>
    );
}
