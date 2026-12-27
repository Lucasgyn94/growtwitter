import { Box, Typography } from "@mui/material";

import { trends } from "../../../features/trends/data/trends";

export const ExploreTrends = () => {
    return (
        <Box
            component="ul"
            aria-label="Assuntos do momento"
            sx={{
                listStyle: "none",
                m: 0,
                p: 0,
            }}
        >
            {trends.map((trend) => (
                <Box
                    component="li"
                    key={trend.id}
                    sx={{
                        px: 2,
                        py: 1.5,
                        transition: "background-color 150ms ease",

                        "&:hover": {
                            backgroundColor: "action.hover",
                        },
                    }}
                >
                    <Typography
                        component="p"
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                            lineHeight: 1.5,
                            mb: 0.5,
                        }}
                    >
                        {trend.category}
                    </Typography>

                    <Typography
                        component="p"
                        variant="body1"
                        sx={{
                            fontWeight: "bold",
                            lineHeight: 1.4,
                            overflowWrap: "anywhere",
                        }}
                    >
                        {trend.title}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
};
