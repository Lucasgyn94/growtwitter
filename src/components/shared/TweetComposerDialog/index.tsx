import { useId, useRef, type FormEvent } from "react";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    DialogContent,
    Divider,
    Typography,
} from "@mui/material";

import { visuallyHidden } from "@mui/utils";

import UserAvatar from "../UserAvatar";

import { useAppSelector } from "../../../app/store/hooks";

import { useCreateTweetMutation } from "../../../services/api/endpoints/tweetsApi";

import { CharacterCounter } from "../../../features/tweets/components/CharacterCounter";

import { PublicationDialog } from "../../../features/tweets/components/PublicationDialog";

import { PublicationField } from "../../../features/tweets/components/PublicationField";

import { usePublicationContent } from "../../../features/tweets/hooks/usePublicationContent";

interface TweetComposerDialogProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const TweetComposerDialog = ({
    open,
    onClose,
    onSuccess,
}: TweetComposerDialogProps) => {
    const user = useAppSelector((state) => state.auth.user);

    const counterId = useId();
    const errorId = useId();

    const contentInputRef = useRef<HTMLTextAreaElement>(null);

    const {
        content,
        trimmedContent,
        errorMessage,
        setErrorMessage,
        characterCount,
        isContentValid,
        counterColor,
        characterAnnouncement,
        handleContentChange,
        resetForm,
    } = usePublicationContent();

    const [createTweet, { isLoading }] = useCreateTweetMutation();

    const canSubmit = Boolean(user && isContentValid);

    const handleClose = () => {
        if (isLoading) return;

        resetForm();
        onClose();
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSubmit || isLoading) return;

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
        <PublicationDialog
            open={open}
            onClose={handleClose}
            title="Criar publicação"
            closeButtonLabel="Fechar janela de publicação"
            isLoading={isLoading}
            initialFocusRef={contentInputRef}
            minHeight={236}
        >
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
                        <PublicationField
                            inputRef={contentInputRef}
                            value={content}
                            onChange={handleContentChange}
                            placeholder="O que está acontecendo?"
                            ariaLabel="Conteúdo da publicação"
                            describedBy={
                                errorMessage
                                    ? `${counterId} ${errorId}`
                                    : counterId
                            }
                            readOnly={isLoading}
                            minRows={5}
                            marginTop={3}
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
                            <CharacterCounter
                                id={counterId}
                                characterCount={characterCount}
                                color={counterColor}
                            />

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

                {/* Anúncios dos limites de caracteres */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {characterAnnouncement}
                </Box>

                {/* Feedback de envio fora da região aria-busy */}
                <Box component="output" aria-atomic="true" sx={visuallyHidden}>
                    {isLoading ? "Publicando sua publicação." : ""}
                </Box>
            </DialogContent>
        </PublicationDialog>
    );
};
