
import { Box, Stack, Typography, Link } from "@mui/material";

const trends = [
    {
        category: "Esportes · Há 45 min",
        title: "Assunto sobre esportes",
    },
    {
        category: "Assunto do Momento em Brasil",
        title: "Assunto do Momento",
    },
    {
        category: "Música · Assunto do Momento",
        title: "Assunto sobre Música",
    },
    {
        category: "Cinema · Assunto do Momento",
        title: "Assunto sobre Filmes e Cinema",
    },
    {
        category: "Entretenimento · Assunto do Momento",
        title: "Assunto sobre Entretenimento",
    },
];

export const TrendsSidebar = () => {
    return (
        <Box
            component="aside"
            sx={{
                width: "100%",
                p: 2,
                boxSizing: "border-box",
            }}
        >
            <Box
                sx={{
                    backgroundColor: "action.hover",
                    borderRadius: 3,
                    p: 2,
                }}
            >
                <Typography
                    variant="subtitle1"
                    sx={{ marginBottom: 2, fontWeight: "bold" }}
                >
                    O que está acontecendo?
                </Typography>

                <Stack spacing={2}>
                    {trends.map((trend) => (
                        <Box key={trend.title}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "text.secondary",
                                    display: "block",
                                }}
                            >
                                {trend.category}
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{ fontWeight: "bold" }}
                            >
                                {trend.title}
                            </Typography>
                        </Box>
                    ))}
                </Stack>

                <Link
                    component="button"
                    underline="hover"
                    sx={{
                        mt: 2,
                        fontSize: "0.8rem",
                        color: "primary.main",
                    }}
                >
                    Mostrar mais
                </Link>
            </Box>
        </Box>
    );
};
