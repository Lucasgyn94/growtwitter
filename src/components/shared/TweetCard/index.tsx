import { lazy, Suspense, useState } from "react";

import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import type { Tweet } from "../../../services/api/endpoints/tweetsApi";

import { useAppSelector } from "../../../app/store/hooks";
import {
    useDeleteTweetMutation,
    useLikeTweetMutation,
    useUnlikeTweetMutation,
} from "../../../services/api/endpoints/tweetsApi";

const ReplyDialog = lazy(() => import("../ReplyDialog"));

interface TweetCardProps {
    tweet: Tweet;
}

const TweetCard = ({ tweet }: TweetCardProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const [replyDialogOpen, setReplyDialogOpen] = useState(false);

    const [isSuccessSnackbarOpen, setIsSuccessSnackbarOpen] = useState(false);

    const [isDeleteErrorSnackbarOpen, setIsDeleteErrorSnackbarOpen] =
        useState(false);

    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const [likeTweet, { isLoading: isLiking }] = useLikeTweetMutation();
    const [unlikeTweet, { isLoading: isUnliking }] = useUnlikeTweetMutation();
    const [deleteTweet, { isLoading: isDeleting }] = useDeleteTweetMutation();

    const isMenuOpen = Boolean(menuAnchorEl);

    const isAuthor = authUser?.id === tweet.author.id;

    const isLiked = tweet.likes.some((like) => like.author.id === authUser?.id);

    const isProcessingLike = isLiking || isUnliking;

    const formattedDate = new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(tweet.createdAt));

    const handleReplySuccess = () => {
        setIsSuccessSnackbarOpen(true);
    };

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

    const handleDeleteTweet = async () => {
        if (isDeleting) return;

        try {
            await deleteTweet(tweet.id).unwrap();

            setDeleteDialogOpen(false);
        } catch (error) {
            console.error("Erro ao excluir publicação:", error);

            setIsDeleteErrorSnackbarOpen(true);
        }
    };

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    padding: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                <Avatar
                    src={tweet.author.imageUrl || undefined}
                    alt={tweet.author.name}
                    sx={{
                        width: 48,
                        height: 48,
                    }}
                />

                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0,
                    }}
                >
                    {/* Cabeçalho */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            minWidth: 0,
                            flexWrap: "wrap",
                        }}
                    >
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: "bold",
                            }}
                        >
                            {tweet.author.name}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            @{tweet.author.username} · {formattedDate}
                        </Typography>

                        {isAuthor && (
                            <IconButton
                                size="small"
                                aria-label="Mais opções da publicação"
                                aria-controls={
                                    isMenuOpen
                                        ? "tweet-options-menu"
                                        : undefined
                                }
                                aria-haspopup="true"
                                aria-expanded={isMenuOpen ? "true" : undefined}
                                onClick={(event) =>
                                    setMenuAnchorEl(event.currentTarget)
                                }
                                sx={{ marginLeft: "auto" }}
                            >
                                <MoreVertIcon fontSize="small" />
                            </IconButton>
                        )}
                    </Box>

                    {/* Conteúdo */}
                    <Typography
                        sx={{
                            overflowWrap: "anywhere",
                            mt: 1,
                        }}
                    >
                        {tweet.content}
                    </Typography>

                    {/* Ações */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: { xs: 4, sm: 6 },
                            mt: 1,
                        }}
                    >
                        {/* Respostas */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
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

                            <Typography variant="body2" color="text.secondary">
                                {tweet.replies.length}
                            </Typography>
                        </Box>

                        {/* Curtidas */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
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
                                        disabled={isProcessingLike || !authUser}
                                        onClick={handleLike}
                                    >
                                        {isLiked ? (
                                            <FavoriteIcon fontSize="small" />
                                        ) : (
                                            <FavoriteBorderIcon fontSize="small" />
                                        )}
                                    </IconButton>
                                </span>
                            </Tooltip>

                            <Typography variant="body2" color="text.secondary">
                                {tweet.likes.length}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Menu de opções da publicação */}
            <Menu
                id="tweet-options-menu"
                anchorEl={menuAnchorEl}
                open={isMenuOpen}
                onClose={() => setMenuAnchorEl(null)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <MenuItem
                    onClick={() => {
                        setMenuAnchorEl(null);
                        setDeleteDialogOpen(true);
                    }}
                    sx={{ color: "error.main" }}
                >
                    Excluir publicação
                </MenuItem>
            </Menu>

            {/* Diálogo de confirmação de exclusão */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => {
                    if (!isDeleting) {
                        setDeleteDialogOpen(false);
                    }
                }}
                aria-labelledby="delete-tweet-dialog-title"
                aria-describedby="delete-tweet-dialog-description"
            >
                <DialogTitle id="delete-tweet-dialog-title">
                    Excluir publicação?
                </DialogTitle>

                <DialogContent>
                    <DialogContentText id="delete-tweet-dialog-description">
                        Tem certeza de que deseja excluir esta publicação? Essa
                        ação não poderá ser desfeita.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setDeleteDialogOpen(false)}
                        disabled={isDeleting}
                    >
                        Cancelar
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleDeleteTweet}
                        loading={isDeleting}
                    >
                        Excluir
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Modal de respostas */}
            <Suspense fallback={null}>
                {replyDialogOpen && (
                    <ReplyDialog
                        tweet={tweet}
                        open={replyDialogOpen}
                        onClose={() => setReplyDialogOpen(false)}
                        onSuccess={handleReplySuccess}
                    />
                )}
            </Suspense>

            {/* Feedback de sucesso da resposta */}
            <Snackbar
                open={isSuccessSnackbarOpen}
                autoHideDuration={4000}
                onClose={() => setIsSuccessSnackbarOpen(false)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setIsSuccessSnackbarOpen(false)}
                >
                    Resposta publicada com sucesso!
                </Alert>
            </Snackbar>

            {/* Feedback de erro na exclusão */}
            <Snackbar
                open={isDeleteErrorSnackbarOpen}
                autoHideDuration={4000}
                onClose={() => setIsDeleteErrorSnackbarOpen(false)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert
                    severity="error"
                    variant="filled"
                    onClose={() => setIsDeleteErrorSnackbarOpen(false)}
                >
                    Não foi possível excluir a publicação. Tente novamente.
                </Alert>
            </Snackbar>
        </>
    );
};

export default TweetCard;
