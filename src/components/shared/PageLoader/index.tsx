import { Box, CircularProgress, Stack, Typography } from "@mui/material";

interface PageLoaderProps {
    message?: string;
}

export const PageLoader = ({
    message = "Carregando página...",
}: PageLoaderProps) => {
    return (
        <Box
            sx={{
                minHeight: "100dvh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "background.default",
                px: 2,
            }}
        >
            <Stack
                component="output"
                spacing={2}
                sx={{
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                <CircularProgress size={36} aria-hidden="true" />

                <Typography
                    component="span"
                    variant="body2"
                    color="text.secondary"
                >
                    {message}
                </Typography>
            </Stack>
        </Box>
    );
};
