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
import { useCreateTweetMutation } from "../../../services/api/endpoints/tweetsApi";

interface TweetComposerDialogProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const MAX_TWEET_LENGTH = 300;
const TWEET_LENGTH_WARNING = 280;

export const TweetComposerDialog = ({
    open,
    onClose,
    onSuccess,
}: TweetComposerDialogProps) => {
    const user = useAppSelector((state) => state.auth.user);

    const dialogTitleId = useId();
    const counterId = useId();
    const errorId = useId();

    const contentInputRef = useRef<HTMLTextAreaElement>(null);

    const [content, setContent] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [createTweet, { isLoading }] = useCreateTweetMutation();

    const characterCount = content.length;

    const remainingCharacters = MAX_TWEET_LENGTH - characterCount;

    const canSubmit = Boolean(user && content.trim());

    const counterColor =
        characterCount >= MAX_TWEET_LENGTH
            ? "error.main"
            : characterCount >= TWEET_LENGTH_WARNING
              ? "warning.main"
              : "text.secondary";

    const characterAnnouncement =
        remainingCharacters === 0
            ? "Limite de 300 caracteres atingido."
            : characterCount >= TWEET_LENGTH_WARNING
              ? "Restam 20 caracteres ou menos."
              : "";

    const resetForm = () => {
        setContent("");
        setErrorMessage(null);
    };

    const handleClose = () => {
        if (isLoading) return;

        resetForm();
        onClose();
    };

    const handleContentChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        setContent(event.target.value.slice(0, MAX_TWEET_LENGTH));
        setErrorMessage(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSubmit || isLoading) return;

        const trimmedContent = content.trim();

        try {
            await createTweet({
                content: trimmedContent,
            }).unwrap();

            resetForm();
            onSuccess();
            onClose();
        } catch {
            setErrorMessage(
                "Não foi possível publicar seu tweet. Tente novamente.",
            );
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby={dialogTitleId}
            maxWidth={false}
            fullWidth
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
                        minHeight: 236,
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
            {/* Título acessível sem alterar o layout visual */}
            <Box component="h2" id={dialogTitleId} sx={visuallyHidden}>
                Criar publicação
            </Box>

            {/* Cabeçalho do diálogo */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 1,
                    pt: 0.5,
                }}
            >
                <IconButton
                    onClick={handleClose}
                    aria-disabled={isLoading}
                    aria-label="Fechar janela de publicação"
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
                    pt: 0.5,
                    pb: 1,
                }}
            >
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    aria-busy={isLoading}
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2,
                    }}
                >
                    <UserAvatar
                        src={user?.imageUrl}
                        name={user?.name}
                        alt=""
                        sx={{
                            width: 37,
                            height: 37,
                            flexShrink: 0,
                        }}
                    />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <TextField
                            inputRef={contentInputRef}
                            fullWidth
                            multiline
                            minRows={5}
                            maxRows={8}
                            placeholder="O que está acontecendo?"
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
                                        borderRadius: 0.5,

                                        "&.Mui-focused": {
                                            outline: "2px solid",
                                            outlineColor: "primary.main",
                                            outlineOffset: 4,
                                        },
                                    },
                                },
                                htmlInput: {
                                    maxLength: MAX_TWEET_LENGTH,
                                    "aria-label": "Conteúdo da publicação",
                                    "aria-describedby": errorMessage
                                        ? `${counterId} ${errorId}`
                                        : counterId,
                                },
                            }}
                            sx={{
                                mt: 3,

                                "& textarea::placeholder": {
                                    color: "text.secondary",
                                    opacity: 1,
                                },
                            }}
                        />

                        {errorMessage && (
                            <Alert
                                id={errorId}
                                severity="error"
                                sx={{
                                    mt: 2,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {errorMessage}
                            </Alert>
                        )}

                        <Divider sx={{ mt: 1, mb: 1 }} />

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            {/* Contador visual e descrição acessível */}
                            <Typography
                                id={counterId}
                                variant="caption"
                                color={counterColor}
                                sx={{
                                    fontVariantNumeric: "tabular-nums",
                                }}
                            >
                                <Box component="span" aria-hidden="true">
                                    {characterCount}/{MAX_TWEET_LENGTH}
                                </Box>

                                <Box component="span" sx={visuallyHidden}>
                                    {characterCount} de {MAX_TWEET_LENGTH}{" "}
                                    caracteres utilizados.
                                </Box>
                            </Typography>

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={!canSubmit}
                                aria-disabled={!canSubmit || isLoading}
                                disableElevation
                                sx={{
                                    minWidth: 70,
                                    minHeight: 29,
                                    px: 2,
                                    py: 0.5,
                                    borderRadius: "14.5px",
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
                                            size={16}
                                            color="inherit"
                                            aria-hidden="true"
                                        />

                                        <Typography
                                            component="span"
                                            variant="inherit"
                                        >
                                            Publicando...
                                        </Typography>
                                    </Box>
                                ) : (
                                    "Tweetar"
                                )}
                            </Button>
                        </Box>
                    </Box>
                </Box>

                {/* Anúncios relevantes para leitores de tela */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {characterAnnouncement}
                </Box>

                {/* Feedback de envio fora da região aria-busy */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {isLoading ? "Publicando sua publicação." : ""}
                </Box>
            </DialogContent>
        </Dialog>
    );
};
