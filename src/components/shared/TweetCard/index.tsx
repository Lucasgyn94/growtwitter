import { lazy, Suspense, useId, useState } from "react";
import { useNavigate } from "react-router-dom";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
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

import UserAvatar from "../UserAvatar";

const ReplyDialog = lazy(() => import("../ReplyDialog"));

interface TweetCardProps {
    tweet: Tweet;
}

const TweetCard = ({ tweet }: TweetCardProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const navigate = useNavigate();

    const tweetOptionsMenuId = useId();
    const deleteTweetDialogId = useId();

    const [replyDialogOpen, setReplyDialogOpen] = useState(false);

    const [isSuccessSnackbarOpen, setIsSuccessSnackbarOpen] = useState(false);

    const [isLikeErrorSnackbarOpen, setIsLikeErrorSnackbarOpen] =
        useState(false);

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

    const formatDate = (date: string) =>
        new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(new Date(date));

    const formattedDate = formatDate(tweet.createdAt);

    const handleProfileNavigation = (userId: string) => {
        navigate(`/profile/${userId}`);
    };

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
            setIsLikeErrorSnackbarOpen(true);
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
            {/* Publicação e respostas */}
            <Box
                component="article"
                aria-label={`Publicação de ${tweet.author.name}`}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: 1.5,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                {/* Conteúdo da publicação */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 1,
                    }}
                >
                    <IconButton
                        aria-label={`Ver perfil de ${tweet.author.name}`}
                        onClick={() => handleProfileNavigation(tweet.author.id)}
                        sx={{
                            alignSelf: "flex-start",
                            padding: 0,
                            borderRadius: "50%",
                            flexShrink: 0,
                            "&.Mui-focusVisible": {
                                outline: "2px solid",
                                outlineColor: "primary.main",
                                outlineOffset: 2,
                            },
                        }}
                    >
                        <UserAvatar
                            src={tweet.author.imageUrl}
                            name={tweet.author.name}
                            sx={{
                                width: 40,
                                height: 40,
                            }}
                        />
                    </IconButton>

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
                            <Link
                                component="button"
                                type="button"
                                underline="hover"
                                color="text.primary"
                                onClick={() =>
                                    handleProfileNavigation(tweet.author.id)
                                }
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "0.875rem",
                                    textAlign: "left",
                                    cursor: "pointer",
                                    maxWidth: "100%",
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {tweet.author.name}
                            </Link>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    fontSize: "0.8125rem",
                                    overflowWrap: "anywhere",
                                    minWidth: 0,
                                }}
                            >
                                <Link
                                    component="button"
                                    type="button"
                                    underline="hover"
                                    color="inherit"
                                    onClick={() =>
                                        handleProfileNavigation(tweet.author.id)
                                    }
                                >
                                    @{tweet.author.username}
                                </Link>
                                {" · "}
                                <time dateTime={tweet.createdAt}>
                                    {formattedDate}
                                </time>
                            </Typography>

                            {isAuthor && (
                                <IconButton
                                    size="small"
                                    aria-label="Mais opções da publicação"
                                    aria-controls={
                                        isMenuOpen
                                            ? tweetOptionsMenuId
                                            : undefined
                                    }
                                    aria-haspopup="menu"
                                    aria-expanded={
                                        isMenuOpen ? "true" : undefined
                                    }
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
                                whiteSpace: "pre-wrap",
                                fontSize: "0.875rem",
                                lineHeight: 1.4,
                                mt: 0.5,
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
                                gap: { xs: 2, sm: 4 },
                                flexWrap: "wrap",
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
                                    sx={{
                                        color: "text.secondary",
                                        width: 36,
                                        height: 36,
                                        "&:hover": { color: "primary.main" },
                                    }}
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
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                }}
                            >
                                <Tooltip
                                    title={isLiked ? "Descurtir" : "Curtir"}
                                >
                                    <span>
                                        <IconButton
                                            size="small"
                                            aria-label={
                                                isLiked
                                                    ? "Descurtir tweet"
                                                    : "Curtir tweet"
                                            }
                                            title={
                                                isLiked ? "Descurtir" : "Curtir"
                                            }
                                            aria-pressed={isLiked}
                                            sx={{
                                                color: isLiked
                                                    ? "error.main"
                                                    : "text.secondary",
                                                width: 36,
                                                height: 36,
                                                "&:hover": {
                                                    color: "error.main",
                                                },
                                            }}
                                            disabled={
                                                isProcessingLike || !authUser
                                            }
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

                {/* Respostas existentes */}
                {tweet.replies.map((reply) => (
                    <Box
                        key={reply.id}
                        sx={{
                            display: "flex",
                            gap: 1,
                            py: 1.5,
                            mt: 1,
                            ml: { xs: 0, sm: 6 },
                            borderTop: 1,
                            borderColor: "divider",
                        }}
                    >
                        <IconButton
                            aria-label={`Ver perfil de ${reply.author.name}`}
                            onClick={() =>
                                handleProfileNavigation(reply.author.id)
                            }
                            sx={{
                                alignSelf: "flex-start",
                                padding: 0,
                                borderRadius: "50%",
                                flexShrink: 0,
                                "&.Mui-focusVisible": {
                                    outline: "2px solid",
                                    outlineColor: "primary.main",
                                    outlineOffset: 2,
                                },
                            }}
                        >
                            <UserAvatar
                                src={reply.author.imageUrl}
                                name={reply.author.name}
                                sx={{
                                    width: 40,
                                    height: 40,
                                }}
                            />
                        </IconButton>

                        <Box
                            sx={{
                                flex: 1,
                                minWidth: 0,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    flexWrap: "wrap",
                                }}
                            >
                                <Link
                                    component="button"
                                    type="button"
                                    underline="hover"
                                    color="text.primary"
                                    onClick={() =>
                                        handleProfileNavigation(reply.author.id)
                                    }
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: "0.875rem",
                                        textAlign: "left",
                                        cursor: "pointer",
                                        maxWidth: "100%",
                                        overflowWrap: "anywhere",
                                    }}
                                >
                                    {reply.author.name}
                                </Link>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        fontSize: "0.8125rem",
                                        overflowWrap: "anywhere",
                                        minWidth: 0,
                                    }}
                                >
                                    <Link
                                        component="button"
                                        type="button"
                                        underline="hover"
                                        color="inherit"
                                        onClick={() =>
                                            handleProfileNavigation(
                                                reply.author.id,
                                            )
                                        }
                                    >
                                        @{reply.author.username}
                                    </Link>
                                    {" · "}
                                    <time dateTime={reply.createdAt}>
                                        {formatDate(reply.createdAt)}
                                    </time>
                                </Typography>
                            </Box>

                            <Typography
                                sx={{
                                    mt: 0.5,
                                    overflowWrap: "anywhere",
                                    whiteSpace: "pre-wrap",
                                    fontSize: "0.875rem",
                                    lineHeight: 1.4,
                                }}
                            >
                                {reply.content}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Box>

            {/* Menu de opções da publicação */}
            <Menu
                id={tweetOptionsMenuId}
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
                aria-labelledby={`${deleteTweetDialogId}-title`}
                aria-describedby={`${deleteTweetDialogId}-description`}
            >
                <DialogTitle id={`${deleteTweetDialogId}-title`}>
                    Excluir publicação?
                </DialogTitle>

                <DialogContent>
                    <DialogContentText
                        id={`${deleteTweetDialogId}-description`}
                    >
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

            {/* Feedback de erro ao curtir ou descurtir */}
            <Snackbar
                open={isLikeErrorSnackbarOpen}
                autoHideDuration={4000}
                onClose={() => setIsLikeErrorSnackbarOpen(false)}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert
                    severity="error"
                    variant="filled"
                    onClose={() => setIsLikeErrorSnackbarOpen(false)}
                >
                    Não foi possível atualizar a curtida. Tente novamente.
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
