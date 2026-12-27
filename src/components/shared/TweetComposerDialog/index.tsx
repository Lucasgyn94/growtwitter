import { useId, useState, type ChangeEvent } from "react";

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

    const counterId = useId();

    const [content, setContent] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [createTweet, { isLoading }] = useCreateTweetMutation();

    const characterCount = content.length;

    const counterColor =
        characterCount >= MAX_TWEET_LENGTH
            ? "error.main"
            : characterCount >= TWEET_LENGTH_WARNING
              ? "warning.main"
              : "text.secondary";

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

    const handleSubmit = async () => {
        const trimmedContent = content.trim();

        if (!trimmedContent || isLoading) return;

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
            aria-label="Criar Tweet"
            maxWidth={false}
            fullWidth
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
                    },
                },
            }}
        >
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
                    disabled={isLoading}
                    aria-label="Fechar janela de publicação"
                    sx={{
                        color: "text.primary",
                    }}
                >
                    <CloseIcon fontSize="small" />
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
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2,
                    }}
                >
                    <UserAvatar
                        src={user?.imageUrl}
                        name={user?.name}
                        sx={{
                            width: 37,
                            height: 37,
                            flexShrink: 0,
                        }}
                    />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <TextField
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
                                    },
                                },
                                htmlInput: {
                                    maxLength: MAX_TWEET_LENGTH,
                                    "aria-label": "Conteúdo da publicação",
                                    "aria-describedby": counterId,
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
                            <Alert severity="error" sx={{ mt: 2 }}>
                                {errorMessage}
                            </Alert>
                        )}

                        <Divider sx={{ mt: 1, mb: 1 }} />

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                            }}
                        >
                            <Typography
                                id={counterId}
                                variant="caption"
                                color={counterColor}
                                sx={{
                                    fontVariantNumeric: "tabular-nums",
                                }}
                            >
                                {characterCount}/{MAX_TWEET_LENGTH}
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                                disabled={!content.trim() || isLoading}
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
            </DialogContent>
        </Dialog>
    );
};
