import {
    useId,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from "react";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogContent,
    Divider,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";

import { visuallyHidden } from "@mui/utils";

import CloseIcon from "@mui/icons-material/Close";

import UserAvatar from "../UserAvatar";

import { useAppSelector } from "../../../app/store/hooks";

import {
    useCreateReplyMutation,
    type Tweet,
} from "../../../services/api/endpoints/tweetsApi";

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
    const originalTweetTitleId = useId();
    const counterId = useId();
    const errorId = useId();

    const contentInputRef = useRef<HTMLTextAreaElement>(null);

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

    const remainingCharacters = MAX_LENGTH - characterCount;

    const canSubmit = Boolean(
        authUser && content.trim() && characterCount <= MAX_LENGTH,
    );

    const counterColor =
        characterCount >= MAX_LENGTH
            ? "error.main"
            : characterCount >= WARNING_LENGTH
              ? "warning.main"
              : "text.secondary";

    const characterAnnouncement =
        remainingCharacters === 0
            ? "Limite de 300 caracteres atingido."
            : characterCount >= WARNING_LENGTH
              ? "Restam 20 caracteres ou menos."
              : "";

    const resetForm = () => {
        setContent("");
        setError("");
    };

    const handleClose = () => {
        if (isLoading) return;

        resetForm();
        onClose();
    };

    const handleContentChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        setContent(event.target.value.slice(0, MAX_LENGTH));
        setError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSubmit || isLoading) return;

        const trimmedContent = content.trim();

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
                transition: {
                    onEntered: () => {
                        contentInputRef.current?.focus();
                    },
                },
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
            {/* Título acessível do diálogo */}
            <Box component="h2" id={replyDialogTitleId} sx={visuallyHidden}>
                Responder publicação
            </Box>

            {/* Cabeçalho do diálogo */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    paddingX: 1,
                    paddingY: 0.5,
                }}
            >
                <IconButton
                    onClick={handleClose}
                    aria-disabled={isLoading}
                    aria-label="Fechar janela de resposta"
                    sx={{
                        color: "text.primary",

                        "&.Mui-focusVisible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: 2,
                        },

                        '&[aria-disabled="true"]': {
                            opacity: 0.5,
                            cursor: "not-allowed",
                        },
                    }}
                >
                    <CloseIcon fontSize="small" aria-hidden="true" />
                </IconButton>
            </Box>

            <DialogContent
                sx={{
                    px: 2,
                    pt: 1,
                    pb: 1.5,
                }}
            >
                {/* Publicação original */}
                <Box
                    component="article"
                    aria-labelledby={originalTweetTitleId}
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        py: 1,
                    }}
                >
                    <Box
                        component="h3"
                        id={originalTweetTitleId}
                        sx={visuallyHidden}
                    >
                        Publicação original de {tweet.author.name}
                    </Box>

                    <UserAvatar
                        src={tweet.author.imageUrl}
                        name={tweet.author.name}
                        alt=""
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
                                component="time"
                                dateTime={tweet.createdAt}
                                sx={{
                                    fontSize: 13,
                                    color: "text.secondary",
                                }}
                            >
                                <Box component="span" aria-hidden="true">
                                    ·{" "}
                                </Box>

                                {formattedDate(tweet.createdAt)}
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
                    component="form"
                    onSubmit={handleSubmit}
                    aria-busy={isLoading}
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
                        alt=""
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
                            inputRef={contentInputRef}
                            fullWidth
                            multiline
                            minRows={4}
                            maxRows={8}
                            placeholder="Postar sua resposta"
                            value={content}
                            onChange={handleContentChange}
                            variant="standard"
                            slotProps={{
                                input: {
                                    disableUnderline: true,
                                    readOnly: isLoading,
                                    sx: {
                                        fontSize: 14,
                                        fontWeight: 500,
                                        lineHeight: 1.5,
                                        borderRadius: 0.5,

                                        "&.Mui-focused": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 4,
                                        },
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
                            {/* Contador de caracteres acessível */}
                            <Typography
                                id={counterId}
                                variant="caption"
                                sx={{
                                    color: counterColor,
                                    fontVariantNumeric: "tabular-nums",
                                }}
                            >
                                <Box component="span" aria-hidden="true">
                                    {characterCount}/{MAX_LENGTH}
                                </Box>

                                <Box component="span" sx={visuallyHidden}>
                                    {characterCount} de {MAX_LENGTH} caracteres
                                    utilizados.
                                </Box>
                            </Typography>

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={!canSubmit}
                                aria-disabled={!canSubmit || isLoading}
                                disableElevation
                                sx={{
                                    minHeight: 30,
                                    px: 2,
                                    py: 0.5,
                                    borderRadius: "999px",
                                    textTransform: "none",
                                    fontSize: 12,
                                    fontWeight: 700,

                                    "&.Mui-focusVisible": {
                                        outline: "2px solid",
                                        outlineColor: "primary.main",
                                        outlineOffset: 2,
                                    },

                                    '&[aria-disabled="true"]:not(.Mui-disabled)':
                                        {
                                            opacity: 0.5,
                                            cursor: "not-allowed",
                                        },
                                }}
                            >
                                {isLoading ? (
                                    <Box
                                        component="span"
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

                {/* Anúncios dos limites de caracteres */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {characterAnnouncement}
                </Box>

                {/* Feedback de envio fora da região aria-busy */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {isLoading ? "Publicando sua resposta." : ""}
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default ReplyDialog;
