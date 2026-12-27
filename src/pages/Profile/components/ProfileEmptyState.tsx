import { Box, Typography } from "@mui/material";

interface ProfileEmptyStateProps {
    title: string;
    description: string;
}

export function ProfileEmptyState({
    title,
    description,
}: ProfileEmptyStateProps) {
    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: 360,
                mx: "auto",
                px: 3,
                py: {
                    xs: 4,
                    sm: 5,
                },
            }}
        >
            <Typography
                component="h2"
                sx={{
                    fontSize: {
                        xs: "1.5rem",
                        sm: "1.75rem",
                    },
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: "text.primary",
                    mb: 1,
                }}
            >
                {title}
            </Typography>

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    lineHeight: 1.5,
                }}
            >
                {description}
            </Typography>
        </Box>
    );
}
