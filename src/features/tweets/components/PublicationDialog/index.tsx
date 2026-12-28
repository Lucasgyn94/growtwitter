import { useId, type ReactNode, type RefObject } from "react";

import { Box, Dialog, IconButton } from "@mui/material";

import { visuallyHidden } from "@mui/utils";

import CloseIcon from "@mui/icons-material/Close";

interface PublicationDialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    closeButtonLabel: string;
    isLoading: boolean;
    initialFocusRef: RefObject<HTMLTextAreaElement | null>;
    minHeight?: number;
    headerPaddingBottom?: number;
    children: ReactNode;
}

export const PublicationDialog = ({
    open,
    onClose,
    title,
    closeButtonLabel,
    isLoading,
    initialFocusRef,
    minHeight,
    headerPaddingBottom = 0,
    children,
}: PublicationDialogProps) => {
    const dialogTitleId = useId();

    const handleClose = () => {
        if (isLoading) return;

        onClose();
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
                        initialFocusRef.current?.focus();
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
                        minHeight,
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
            <Box component="h2" id={dialogTitleId} sx={visuallyHidden}>
                {title}
            </Box>

            {/* Cabeçalho compartilhado */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    px: 1,
                    pt: 0.5,
                    pb: headerPaddingBottom,
                }}
            >
                <IconButton
                    onClick={handleClose}
                    aria-disabled={isLoading}
                    aria-label={closeButtonLabel}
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

            {children}
        </Dialog>
    );
};
