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

import {
    useCreateReplyMutation,
    type Tweet,
} from "../../../services/api/endpoints/tweetsApi";

import { CharacterCounter } from "../../../features/tweets/components/CharacterCounter";

import { PublicationDialog } from "../../../features/tweets/components/PublicationDialog";

import { PublicationField } from "../../../features/tweets/components/PublicationField";

import { usePublicationContent } from "../../../features/tweets/hooks/usePublicationContent";

interface ReplyDialogProps {
    tweet: Tweet;
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const ReplyDialog = ({ tweet, open, onClose, onSuccess }: ReplyDialogProps) => {
    const authUser = useAppSelector((state) => state.auth.user);

    const originalTweetTitleId = useId();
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

    const [createReply, { isLoading }] = useCreateReplyMutation();

    const formattedDate = (date: string) => {
        return new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(new Date(date));
    };

    const canSubmit = Boolean(authUser && isContentValid);

    const handleClose = () => {
        if (isLoading) return;

        resetForm();
        onClose();
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSubmit || isLoading) return;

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

            setErrorMessage(
                "Não foi possível publicar a resposta. Tente novamente.",
            );
        }
    };

    return (
        <PublicationDialog
            open={open}
            onClose={handleClose}
            title="Responder publicação"
            closeButtonLabel="Fechar janela de resposta"
            isLoading={isLoading}
            initialFocusRef={contentInputRef}
            headerPaddingBottom={0.5}
        >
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
                        <PublicationField
                            inputRef={contentInputRef}
                            value={content}
                            onChange={handleContentChange}
                            placeholder="Postar sua resposta"
                            ariaLabel="Conteúdo da resposta"
                            describedBy={
                                errorMessage
                                    ? `${counterId} ${errorId}`
                                    : counterId
                            }
                            readOnly={isLoading}
                            minRows={4}
                            lineHeight={1.5}
                        />

                        {errorMessage && (
                            <Alert
                                id={errorId}
                                severity="error"
                                sx={{
                                    mt: 1,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {errorMessage}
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
        </PublicationDialog>
    );
};

export default ReplyDialog;
