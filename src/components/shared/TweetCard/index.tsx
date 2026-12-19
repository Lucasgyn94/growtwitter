
import { lazy, Suspense, useState } from "react";

import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import type { Tweet } from "../../../services/api/endpoints/tweetsApi";

import { useAppSelector } from "../../../app/store/hooks";
import {
    useLikeTweetMutation,
    useUnlikeTweetMutation
} from "../../../services/api/endpoints/tweetsApi";

const ReplyDialog = lazy(() => import("../ReplyDialog"));

interface TweetCardProps {
    tweet: Tweet;
}

const TweetCard = ({ tweet }: TweetCardProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const [replyDialogOpen, setReplyDialogOpen] = useState(false);

    const [likeTweet, { isLoading: isLiking }] = useLikeTweetMutation();
    const [unlikeTweet, { isLoading: isUnliking }] = useUnlikeTweetMutation();

    const isLiked = tweet.likes.some(
        (like) => like.author.id === authUser?.id
    );

    const isProcessingLike = isLiking || isUnliking;

    const formattedDate = new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(new Date(tweet.createdAt));

    const handleLike = async () => {
        if (!authUser || isProcessingLike) return;

        try {
            if (isLiked) {
                await unlikeTweet({ tweetId: tweet.id }).unwrap();
            } else {
                await likeTweet({ tweetId: tweet.id }).unwrap();
            }
        } catch (error) {
            console.error("Erro ao atualizar curtida:", error);
        }
    };

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    gap: 2,
                    padding: 2,
                    borderBottom: 1,
                    borderColor: 'divider'
                }}
            >
                <Avatar
                    src={tweet.author.imageUrl || undefined}
                    alt={tweet.author.name}
                    sx={{
                        width: 48,
                        height: 48
                    }}
                />

                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0
                    }}
                >
                    {/* Cabeçalho */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            minWidth: 0,
                            flexWrap: 'wrap'
                        }}
                    >
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 'bold'
                            }}
                        >
                            {tweet.author.name}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            @{tweet.author.username} · {formattedDate}
                        </Typography>
                    </Box>

                    {/* Conteúdo */}
                    <Typography
                        sx={{
                            overflowWrap: 'anywhere',
                            mt: 1
                        }}
                    >
                        {tweet.content}
                    </Typography>

                    {/* Ações */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            gap: { xs: 4, sm: 6 },
                            mt: 1,
                        }}
                    >
                        {/* Respostas */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5
                            }}
                        >
                            <IconButton
                                size="small"
                                aria-label="Responder ao tweet"
                                title="Responder"
                                color="primary"
                                onClick={() => setReplyDialogOpen(true)}
                                disabled={!authUser}
                            >
                                <ChatBubbleOutlineIcon fontSize="small" />
                            </IconButton>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {tweet.replies.length}
                            </Typography>
                        </Box>

                        {/* Curtidas */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5
                            }}
                        >
                            <Tooltip title={isLiked ? "Descurtir" : "Curtir"}>
                                <span>
                                    <IconButton
                                        size="small"
                                        aria-label={
                                            isLiked
                                                ? "Descurtir tweet"
                                                : "Curtir tweet"
                                        }
                                        title={isLiked ? "Descurtir" : "Curtir"}
                                        color="error"
                                        disabled={
                                            isProcessingLike || !authUser
                                        }
                                        onClick={handleLike}
                                    >
                                        {isLiked
                                            ? <FavoriteIcon fontSize="small" />
                                            : <FavoriteBorderIcon fontSize="small" />
                                        }
                                    </IconButton>
                                </span>
                            </Tooltip>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {tweet.likes.length}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Modal de respostas */}
            <Suspense fallback={null}>
                {replyDialogOpen && (
                    <ReplyDialog
                        tweet={tweet}
                        open={replyDialogOpen}
                        onClose={() => setReplyDialogOpen(false)}
                    />
                )}
            </Suspense>
        </>
    );
};

export default TweetCard;
