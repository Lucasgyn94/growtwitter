import { Box, Typography } from "@mui/material";

export const AuthBranding = () => {
    return (
        <Box
            sx={{
                flex: {
                    md: 1.1,
                },
                minWidth: 0,
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                px: {
                    xs: 2,
                    sm: 3,
                    md: 4,
                    lg: 5,
                },
                py: {
                    xs: 2.5,
                    md: 5,
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                textAlign: {
                    xs: "center",
                    md: "left",
                },
            }}
        >
            <Typography
                component="p"
                variant="h4"
                sx={{
                    fontWeight: 800,
                    fontSize: {
                        xs: "1.75rem",
                        md: "2.125rem",
                    },
                }}
            >
                Growtwitter
            </Typography>

            <Box
                sx={{
                    display: {
                        xs: "none",
                        md: "block",
                    },
                    mt: 1.5,
                }}
            >
                <Typography
                    component="p"
                    variant="caption"
                    sx={{
                        mb: 1.5,
                    }}
                >
                    Trabalho final do bloco intermediário
                </Typography>

                <Typography
                    component="p"
                    variant="body1"
                    sx={{
                        lineHeight: 1.6,
                    }}
                >
                    O Growtwitter é a plataforma definitiva para todos os
                    apaixonados por redes sociais que buscam uma experiência
                    familiar e poderosa, semelhante ao Twitter, mas com um toque
                    único.
                </Typography>

                <Typography
                    component="p"
                    variant="body1"
                    sx={{
                        mt: 1.5,
                        lineHeight: 1.6,
                    }}
                >
                    Seja parte desta comunidade que valoriza a liberdade de
                    expressão, a conexão com pessoas de todo o mundo e a
                    disseminação de ideias.
                </Typography>
            </Box>
        </Box>
    );
};
