import { useState } from "react";

import {
    Alert,
    Avatar,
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

const ReplyDialog = ({ tweet, open, onClose, onSuccess }: ReplyDialogProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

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

    const handleClose = () => {
        if (isLoading) return;

        setContent("");
        setError("");
        onClose();
    };

    const handleSubmit = async () => {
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

            setContent("");
            setError("");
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
            maxWidth="sm"
            aria-labelledby="reply-dialog-title"
        >
            <DialogTitle
                id="reply-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                Responder
                <IconButton
                    onClick={handleClose}
                    disabled={isLoading}
                    aria-label="Fechar"
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                {/* Tweet original */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        py: 2,
                    }}
                >
                    <Avatar
                        src={tweet.author.imageUrl || undefined}
                        alt={tweet.author.name}
                    />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            <Typography sx={{ fontWeight: "bold" }}>
                                {tweet.author.name}
                            </Typography>

                            <Typography color="text.secondary">
                                @{tweet.author.username}
                            </Typography>

                            <Typography color="text.secondary">
                                · {formattedDate(tweet.createdAt)}
                            </Typography>
                        </Box>

                        <Typography
                            sx={{
                                mt: 1,
                                overflowWrap: "anywhere",
                            }}
                        >
                            {tweet.content}
                        </Typography>
                    </Box>
                </Box>

                <Divider />

                {/* Respostas existentes */}
                {tweet.replies.map((reply) => (
                    <Box
                        key={reply.id}
                        sx={{
                            display: "flex",
                            gap: 2,
                            py: 2,
                        }}
                    >
                        <Avatar
                            src={reply.author.imageUrl || undefined}
                            alt={reply.author.name}
                        />

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 1,
                                }}
                            >
                                <Typography sx={{ fontWeight: "bold" }}>
                                    {reply.author.name}
                                </Typography>

                                <Typography color="text.secondary">
                                    @{reply.author.username}
                                </Typography>

                                <Typography color="text.secondary">
                                    · {formattedDate(reply.createdAt)}
                                </Typography>
                            </Box>

                            <Typography
                                sx={{
                                    mt: 1,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {reply.content}
                            </Typography>
                        </Box>
                    </Box>
                ))}

                {tweet.replies.length === 0 && (
                    <Typography color="text.secondary" sx={{ py: 2 }}>
                        Nenhuma resposta ainda. Seja o primeiro a responder!
                    </Typography>
                )}

                <Divider />

                {/* Formulário */}
                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        py: 2,
                    }}
                >
                    <Avatar
                        src={authUser?.imageUrl || undefined}
                        alt={authUser?.name || "Usuário"}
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
                            minRows={3}
                            maxRows={6}
                            placeholder="Postar sua resposta"
                            value={content}
                            onChange={(event) => {
                                setContent(event.target.value);
                                setError("");
                            }}
                            slotProps={{
                                htmlInput: {
                                    maxLength: MAX_LENGTH,
                                },
                            }}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mt: 1,
                                gap: 2,
                            }}
                        >
                            <Typography
                                variant="body2"
                                color={
                                    content.length >= MAX_LENGTH
                                        ? "error"
                                        : "text.secondary"
                                }
                            >
                                {content.length}/{MAX_LENGTH}
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                                disabled={
                                    isLoading || !content.trim() || !authUser
                                }
                            >
                                {isLoading ? (
                                    <Box
                                        role="status"
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                        }}
                                    >
                                        <CircularProgress
                                            size={18}
                                            color="inherit"
                                            aria-hidden="true"
                                        />
                                        <Typography variant="body2">
                                            Enviando resposta...
                                        </Typography>
                                    </Box>
                                ) : (
                                    "Responder"
                                )}
                            </Button>
                        </Box>

                        {error && (
                            <Alert severity="error" sx={{ mt: 2 }}>
                                {error}
                            </Alert>
                        )}
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default ReplyDialog;
