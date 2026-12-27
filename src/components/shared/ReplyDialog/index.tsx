import { useId, useState } from "react";

import UserAvatar from "../UserAvatar";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import type { Tweet } from "../../../services/api/endpoints/tweetsApi";

import { useAppSelector } from "../../../app/store/hooks";
import { useCreateReplyMutation } from "../../../services/api/endpoints/tweetsApi";

interface ReplyDialogProps {
    tweet: Tweet;
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const MAX_LENGTH = 300;
const WARNING_LENGTH = 280;

const ReplyDialog = ({ tweet, open, onClose, onSuccess }: ReplyDialogProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const replyDialogTitleId = useId();
    const counterId = useId();
    const errorId = useId();

    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    const [createReply, { isLoading }] = useCreateReplyMutation();

    const formattedDate = (date: string) => {
        return new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(new Date(date));
    };

    const characterCount = content.length;

    const counterColor =
        characterCount >= MAX_LENGTH
            ? "error.main"
            : characterCount >= WARNING_LENGTH
              ? "warning.main"
              : "text.secondary";

    const resetForm = () => {
        setContent("");
        setError("");
    };

    const handleClose = () => {
        if (isLoading) return;

        resetForm();
        onClose();
    };

    const handleSubmit = async () => {
        if (!authUser || isLoading) return;

        const trimmedContent = content.trim();

        if (!trimmedContent) {
            setError("Digite uma resposta antes de publicar.");
            return;
        }

        if (trimmedContent.length > MAX_LENGTH) {
            setError("A resposta deve ter no máximo 300 caracteres.");
            return;
        }

        try {
            await createReply({
                content: trimmedContent,
                replyTo: tweet.id,
            }).unwrap();

            resetForm();

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Erro ao publicar resposta:", error);

            setError("Não foi possível publicar a resposta. Tente novamente.");
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth={false}
            aria-labelledby={replyDialogTitleId}
            slotProps={{
                container: {
                    sx: {
                        alignItems: "flex-start",
                    },
                },
                paper: {
                    sx: {
                        width: "100%",
                        maxWidth: 454,
                        marginX: 2,
                        marginTop: {
                            xs: 2,
                            sm: "clamp(32px, 13.2vh, 132px)",
                        },
                        marginBottom: 2,
                        borderRadius: "11px",
                        bgcolor: "background.default",
                        backgroundImage: "none",
                        border: 1,
                        borderColor: "divider",
                        maxHeight: {
                            xs: "calc(100dvh - 32px)",
                            sm: "calc(100dvh - clamp(32px, 13.2vh, 132px) - 16px)",
                        },
                    },
                },
            }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingX: 1,
                    paddingY: 0.5,
                }}
            >
                <Box
                    component="span"
                    id={replyDialogTitleId}
                    sx={{
                        position: "absolute",
                        width: "1px",
                        height: "1px",
                        padding: 0,
                        margin: "-1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        border: 0,
                    }}
                >
                    Responder publicação
                </Box>

                <IconButton
                    onClick={handleClose}
                    disabled={isLoading}
                    aria-label="Fechar janela de resposta"
                    sx={{
                        color: "text.primary",
                    }}
                >
                    <CloseIcon fontSize="small" />
                </IconButton>
            </DialogTitle>

            <DialogContent
                sx={{
                    px: 2,
                    pt: 1,
                    pb: 1.5,
                }}
            >
                {/* Publicação original */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        py: 1,
                    }}
                >
                    <UserAvatar
                        src={tweet.author.imageUrl}
                        name={tweet.author.name}
                        sx={{
                            width: 37,
                            height: 37,
                            flexShrink: 0,
                        }}
                    />

                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 0,
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "baseline",
                                flexWrap: "wrap",
                                columnGap: 0.75,
                                rowGap: 0.25,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: "text.primary",
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {tweet.author.name}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 13,
                                    color: "text.secondary",
                                    overflowWrap: "anywhere",
                                }}
                            >
                                @{tweet.author.username}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 13,
                                    color: "text.secondary",
                                }}
                            >
                                · {formattedDate(tweet.createdAt)}
                            </Typography>
                        </Box>

                        <Typography
                            sx={{
                                mt: 0.5,
                                fontSize: 14,
                                lineHeight: 1.5,
                                color: "text.primary",
                                whiteSpace: "pre-wrap",
                                overflowWrap: "anywhere",
                            }}
                        >
                            {tweet.content}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ my: 1 }} />

                {/* Formulário de resposta */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        pt: 1,
                    }}
                >
                    <UserAvatar
                        src={authUser?.imageUrl}
                        name={authUser?.name}
                        sx={{
                            width: 37,
                            height: 37,
                            flexShrink: 0,
                        }}
                    />

                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 0,
                        }}
                    >
                        <TextField
                            fullWidth
                            multiline
                            minRows={4}
                            maxRows={8}
                            placeholder="Postar sua resposta"
                            value={content}
                            onChange={(event) => {
                                setContent(
                                    event.target.value.slice(0, MAX_LENGTH),
                                );
                                setError("");
                            }}
                            variant="standard"
                            slotProps={{
                                input: {
                                    disableUnderline: true,
                                    readOnly: isLoading,
                                    sx: {
                                        fontSize: 14,
                                        fontWeight: 500,
                                        lineHeight: 1.5,
                                    },
                                },
                                htmlInput: {
                                    maxLength: MAX_LENGTH,
                                    "aria-label": "Conteúdo da resposta",
                                    "aria-describedby": error
                                        ? `${counterId} ${errorId}`
                                        : counterId,
                                },
                            }}
                            sx={{
                                "& textarea::placeholder": {
                                    color: "text.secondary",
                                    opacity: 1,
                                },
                            }}
                        />

                        {error && (
                            <Alert
                                id={errorId}
                                severity="error"
                                sx={{
                                    mt: 1,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {error}
                            </Alert>
                        )}

                        <Divider sx={{ mt: 1.5, mb: 1 }} />

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            <Typography
                                id={counterId}
                                variant="caption"
                                sx={{
                                    color: counterColor,
                                    fontVariantNumeric: "tabular-nums",
                                }}
                            >
                                {characterCount}/{MAX_LENGTH}
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                                disabled={
                                    isLoading || !content.trim() || !authUser
                                }
                                disableElevation
                                aria-busy={isLoading}
                                sx={{
                                    minHeight: 30,
                                    px: 2,
                                    py: 0.5,
                                    borderRadius: "999px",
                                    textTransform: "none",
                                    fontSize: 12,
                                    fontWeight: 700,
                                }}
                            >
                                {isLoading ? (
                                    <Box
                                        component="output"
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                        }}
                                    >
                                        <CircularProgress
                                            size={14}
                                            color="inherit"
                                            aria-hidden="true"
                                        />

                                        <Typography
                                            component="span"
                                            sx={{
                                                fontSize: "inherit",
                                                fontWeight: "inherit",
                                            }}
                                        >
                                            Respondendo...
                                        </Typography>
                                    </Box>
                                ) : (
                                    "Responder"
                                )}
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default ReplyDialog;
