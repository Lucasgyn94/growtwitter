import { lazy, Suspense, useId, useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";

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

import { visuallyHidden } from "@mui/utils";

import { getFocusTargetAfterDeletion } from "../../../utils/accessibility/getFocusTargetAfterDeletion";
import { restoreFocusAfterDeletion } from "../../../utils/accessibility/restoreFocusAfterDeletion";

const ReplyDialog = lazy(() => import("../ReplyDialog"));

interface TweetCardProps {
    tweet: Tweet;
}

const TweetCard = ({ tweet }: TweetCardProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const tweetOptionsMenuId = useId();
    const tweetOptionsButtonId = useId();
    const deleteTweetDialogId = useId();

    const tweetOptionsButtonRef = useRef<HTMLButtonElement>(null);
    const cancelDeleteButtonRef = useRef<HTMLButtonElement>(null);
    const shouldOpenDeleteDialogRef = useRef(false);

    const tweetArticleRef = useRef<HTMLElement>(null);
    const deleteDialogRef = useRef<HTMLDivElement>(null);
    const deletionSucceededRef = useRef(false);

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

        const article = tweetArticleRef.current;

        const focusTarget = article
            ? getFocusTargetAfterDeletion(article)
            : null;

        let cancelFocusRestoration: (() => void) | undefined;

        try {
            deletionSucceededRef.current = true;

            if (article) {
                cancelFocusRestoration = restoreFocusAfterDeletion(
                    article,
                    focusTarget,
                    deleteDialogRef.current,
                );
            }

            await deleteTweet(tweet.id).unwrap();

            setDeleteDialogOpen(false);
        } catch (error) {
            deletionSucceededRef.current = false;

            cancelFocusRestoration?.();

            console.error("Erro ao excluir publicação:", error);

            setIsDeleteErrorSnackbarOpen(true);
        }
    };

    return (
        <>
            {/* Publicação e respostas */}
            <Box
                ref={tweetArticleRef}
                component="article"
                data-tweet-id={tweet.id}
                tabIndex={-1}
                aria-label={`Publicação de ${tweet.author.name}`}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: 1.5,
                    borderBottom: 1,
                    borderColor: "divider",

                    "&:focus": {
                        outline: "2px solid",
                        outlineColor: "primary.main",
                        outlineOffset: -2,
                    },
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
                        component={RouterLink}
                        to={`/profile/${tweet.author.id}`}
                        aria-label={`Ver perfil de ${tweet.author.name}`}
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
                            alt=""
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
                                component={RouterLink}
                                to={`/profile/${tweet.author.id}`}
                                underline="hover"
                                color="text.primary"
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "0.875rem",
                                    textAlign: "left",
                                    cursor: "pointer",
                                    maxWidth: "100%",
                                    overflowWrap: "anywhere",

                                    "&:focus-visible": {
                                        outline: "2px solid",
                                        outlineColor: "primary.main",
                                        outlineOffset: 2,
                                        borderRadius: 0.5,
                                    },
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
                                    component={RouterLink}
                                    to={`/profile/${tweet.author.id}`}
                                    underline="hover"
                                    color="inherit"
                                    sx={{
                                        "&:focus-visible": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 2,
                                            borderRadius: 0.5,
                                        },
                                    }}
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
                                    ref={tweetOptionsButtonRef}
                                    id={tweetOptionsButtonId}
                                    size="small"
                                    aria-label="Mais opções da publicação"
                                    aria-controls={
                                        isMenuOpen
                                            ? tweetOptionsMenuId
                                            : undefined
                                    }
                                    aria-haspopup="menu"
                                    aria-expanded={isMenuOpen}
                                    onClick={(event) =>
                                        setMenuAnchorEl(event.currentTarget)
                                    }
                                    sx={{
                                        marginLeft: "auto",

                                        "&.Mui-focusVisible": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 2,
                                        },
                                    }}
                                >
                                    <MoreVertIcon
                                        fontSize="small"
                                        aria-hidden="true"
                                    />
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
                                    aria-haspopup="dialog"
                                    title="Responder"
                                    sx={{
                                        color: "text.secondary",
                                        width: 36,
                                        height: 36,

                                        "&:hover": {
                                            color: "primary.main",
                                        },

                                        "&.Mui-focusVisible": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 2,
                                        },
                                    }}
                                    onClick={() => setReplyDialogOpen(true)}
                                    disabled={!authUser}
                                >
                                    <ChatBubbleOutlineIcon
                                        fontSize="small"
                                        aria-hidden="true"
                                    />
                                </IconButton>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {tweet.replies.length}

                                    <Box component="span" sx={visuallyHidden}>
                                        {tweet.replies.length === 1
                                            ? " resposta"
                                            : " respostas"}
                                    </Box>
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
                                    describeChild
                                >
                                    <span>
                                        <IconButton
                                            size="small"
                                            aria-label="Curtir publicação"
                                            aria-pressed={isLiked}
                                            aria-busy={isProcessingLike}
                                            aria-disabled={
                                                isProcessingLike || !authUser
                                            }
                                            sx={{
                                                color: isLiked
                                                    ? "error.main"
                                                    : "text.secondary",
                                                width: 36,
                                                height: 36,

                                                "&:hover": {
                                                    color: "error.main",
                                                },

                                                "&.Mui-focusVisible": {
                                                    outline: "2px solid",
                                                    outlineColor:
                                                        "primary.main",
                                                    outlineOffset: 2,
                                                },

                                                '&[aria-disabled="true"]': {
                                                    opacity: 0.5,
                                                    cursor: "not-allowed",
                                                },
                                            }}
                                            disabled={!authUser}
                                            onClick={handleLike}
                                        >
                                            {isLiked ? (
                                                <FavoriteIcon
                                                    fontSize="small"
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <FavoriteBorderIcon
                                                    fontSize="small"
                                                    aria-hidden="true"
                                                />
                                            )}
                                        </IconButton>
                                    </span>
                                </Tooltip>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {tweet.likes.length}

                                    <Box component="span" sx={visuallyHidden}>
                                        {tweet.likes.length === 1
                                            ? " curtida"
                                            : " curtidas"}
                                    </Box>
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                {/* Respostas existentes */}
                {tweet.replies.map((reply) => (
                    <Box
                        key={reply.id}
                        component="article"
                        aria-label={`Resposta de ${reply.author.name}`}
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
                            component={RouterLink}
                            to={`/profile/${reply.author.id}`}
                            aria-label={`Ver perfil de ${reply.author.name}`}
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
                                alt=""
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
                                    component={RouterLink}
                                    to={`/profile/${reply.author.id}`}
                                    underline="hover"
                                    color="text.primary"
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: "0.875rem",
                                        textAlign: "left",
                                        cursor: "pointer",
                                        maxWidth: "100%",
                                        overflowWrap: "anywhere",

                                        "&:focus-visible": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 2,
                                            borderRadius: 0.5,
                                        },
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
                                        component={RouterLink}
                                        to={`/profile/${reply.author.id}`}
                                        underline="hover"
                                        color="inherit"
                                        sx={{
                                            "&:focus-visible": {
                                                outline: "2px solid",
                                                outlineColor: "primary.main",
                                                outlineOffset: 2,
                                                borderRadius: 0.5,
                                            },
                                        }}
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
                anchorEl={menuAnchorEl}
                open={isMenuOpen}
                onClose={() => setMenuAnchorEl(null)}
                slotProps={{
                    list: {
                        id: tweetOptionsMenuId,
                        "aria-labelledby": tweetOptionsButtonId,
                    },
                    transition: {
                        onExited: () => {
                            if (shouldOpenDeleteDialogRef.current) {
                                shouldOpenDeleteDialogRef.current = false;
                                setDeleteDialogOpen(true);
                            }
                        },
                    },
                }}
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
                        shouldOpenDeleteDialogRef.current = true;
                        setMenuAnchorEl(null);
                    }}
                    sx={{
                        color: "error.main",
                    }}
                >
                    Excluir publicação
                </MenuItem>
            </Menu>

            {/* Diálogo de confirmação de exclusão */}
            <Dialog
                open={deleteDialogOpen}
                disableRestoreFocus
                onClose={() => {
                    if (!isDeleting) {
                        setDeleteDialogOpen(false);
                    }
                }}
                aria-labelledby={`${deleteTweetDialogId}-title`}
                aria-describedby={`${deleteTweetDialogId}-description`}
                slotProps={{
                    paper: {
                        ref: deleteDialogRef,
                    },
                    transition: {
                        onEntered: () => {
                            cancelDeleteButtonRef.current?.focus();
                        },
                        onExited: () => {
                            if (!deletionSucceededRef.current) {
                                tweetOptionsButtonRef.current?.focus();
                            }
                        },
                    },
                }}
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
                        ref={cancelDeleteButtonRef}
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
