import { Box, Stack, Typography } from "@mui/material";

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
            aria-labelledby="trends-heading"
            sx={{
                width: "100%",
                p: 2,
                boxSizing: "border-box",
            }}
        >
            <Box
                sx={{
                    backgroundColor: "action.hover",
                    borderRadius: 4,
                    p: 2,
                }}
            >
                <Typography
                    id="trends-heading"
                    component="h2"
                    variant="h6"
                    sx={{
                        mb: 2,
                        fontWeight: "bold",
                        lineHeight: 1.3,
                    }}
                >
                    O que está acontecendo?
                </Typography>

                <Stack
                    component="ul"
                    spacing={2}
                    sx={{
                        listStyle: "none",
                        m: 0,
                        p: 0,
                    }}
                >
                    {trends.map((trend) => (
                        <Box component="li" key={trend.title}>
                            <Typography
                                component="p"
                                variant="caption"
                                sx={{
                                    color: "text.secondary",
                                    display: "block",
                                    lineHeight: 1.5,
                                    mb: 0.5,
                                }}
                            >
                                {trend.category}
                            </Typography>

                            <Typography
                                component="p"
                                variant="body2"
                                sx={{
                                    fontWeight: "bold",
                                    lineHeight: 1.4,
                                    m: 0,
                                }}
                            >
                                {trend.title}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
};
