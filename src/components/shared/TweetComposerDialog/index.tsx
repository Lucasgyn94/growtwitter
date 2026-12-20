import {
    Alert,
    Avatar,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector } from "../../../app/store/hooks";
import { useState, type ChangeEvent } from "react";
import { useCreateTweetMutation } from "../../../services/api/endpoints/tweetsApi";

interface TweetComposerDialogProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const MAX_TWEET_LENGTH = 300;

export const TweetComposerDialog = ({
    open,
    onClose,
    onSuccess,
}: TweetComposerDialogProps) => {
    const user = useAppSelector((state) => state.auth.user);

    const [content, setContent] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [createTweet, { isLoading }] = useCreateTweetMutation();

    const handleClose = () => {
        if (isLoading) return;

        setContent("");
        setErrorMessage(null);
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

            onSuccess();
            handleClose();
        } catch {
            setErrorMessage(
                "Não foi possível publicar seu tweet. Tente novamente.",
            );
        }
    };

    return (
        <Dialog
            open={open}
            onClose={() => {
                if (!isLoading) handleClose();
            }}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    Criar Tweet
                    <IconButton
                        onClick={handleClose}
                        disabled={isLoading}
                        aria-label="Fechar janela"
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            <DialogContent>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2,
                        paddingTop: 1,
                    }}
                >
                    <Avatar
                        src={user?.imageUrl || undefined}
                        alt={user?.name || "Usuário"}
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <TextField
                            fullWidth
                            multiline
                            minRows={4}
                            maxRows={8}
                            placeholder="O que está acontecendo?"
                            value={content}
                            onChange={handleContentChange}
                            variant="standard"
                            slotProps={{
                                input: {
                                    disableUnderline: true,
                                },
                            }}
                        />

                        {errorMessage && (
                            <Alert severity="error" sx={{ marginTop: 2 }}>
                                {errorMessage}
                            </Alert>
                        )}

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginTop: 2,
                            }}
                        >
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {content.length}/{MAX_TWEET_LENGTH}
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                                disabled={!content.trim() || isLoading}
                                sx={{
                                    borderRadius: 5,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                }}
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
                                            size={20}
                                            color="inherit"
                                            aria-hidden="true"
                                        />
                                        <Typography variant="body2">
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
