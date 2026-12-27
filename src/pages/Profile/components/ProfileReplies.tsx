import type { ComponentProps } from "react";

import { Alert, Box, CircularProgress, Stack, Typography } from "@mui/material";

import UserAvatar from "../../../components/shared/UserAvatar";
import type TweetCard from "../../../components/shared/TweetCard";

import { ProfileEmptyState } from "./ProfileEmptyState";

type Tweet = ComponentProps<typeof TweetCard>["tweet"];

type ProfileReply = Tweet["replies"][number] & {
    originalTweet: Tweet;
};

interface ProfileRepliesProps {
    replies: ProfileReply[];
    isOwnProfile: boolean;
    isLoading: boolean;
    isError: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
});

export function ProfileReplies({
    replies,
    isOwnProfile,
    isLoading,
    isError,
}: ProfileRepliesProps) {
    if (isLoading) {
        return (
            <Box
                component="output"
                aria-label="Carregando respostas"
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
                Não foi possível carregar as respostas.
            </Alert>
        );
    }

    if (replies.length === 0) {
        return (
            <ProfileEmptyState
                title={
                    isOwnProfile
                        ? "Você ainda não respondeu a nenhum tweet"
                        : "Nenhuma resposta por aqui"
                }
                description={
                    isOwnProfile
                        ? "Quando você responder a uma publicação, sua resposta será exibida aqui."
                        : "Quando este usuário responder a uma publicação, a resposta será exibida aqui."
                }
            />
        );
    }

    return (
        <Stack spacing={0}>
            {replies.map((reply) => (
                <Box
                    key={reply.id}
                    component="article"
                    sx={{
                        display: "flex",
                        gap: {
                            xs: 1.5,
                            sm: 2,
                        },
                        p: 2,
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <UserAvatar
                        src={reply.author.imageUrl}
                        name={reply.author.name}
                        sx={{
                            width: {
                                xs: 40,
                                sm: 48,
                            },
                            height: {
                                xs: 40,
                                sm: 48,
                            },
                        }}
                    />

                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 0,
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            sx={{
                                flexWrap: "wrap",
                                alignItems: "center",
                            }}
                        >
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 800,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {reply.author.name}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    overflowWrap: "anywhere",
                                }}
                            >
                                @{reply.author.username} ·{" "}
                                {dateFormatter.format(
                                    new Date(reply.createdAt),
                                )}
                            </Typography>
                        </Stack>

                        <Typography
                            sx={{
                                mt: 1,
                                whiteSpace: "pre-wrap",
                                overflowWrap: "anywhere",
                            }}
                        >
                            {reply.content}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                                display: "block",
                                mt: 1,
                                overflowWrap: "anywhere",
                            }}
                        >
                            Em resposta a @{reply.originalTweet.author.username}
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Stack>
    );
}
