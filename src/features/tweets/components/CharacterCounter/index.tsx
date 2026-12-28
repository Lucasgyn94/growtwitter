import { Box, Typography } from "@mui/material";

import { visuallyHidden } from "@mui/utils";

import { MAX_PUBLICATION_LENGTH } from "../../constants/publication";

import type { PublicationCounterColor } from "../../types/publication";

interface CharacterCounterProps {
    id: string;
    characterCount: number;
    color: PublicationCounterColor;
}

export const CharacterCounter = ({
    id,
    characterCount,
    color,
}: CharacterCounterProps) => {
    return (
        <Typography
            id={id}
            variant="caption"
            sx={{
                color,
                fontVariantNumeric: "tabular-nums",
            }}
        >
            <Box component="span" aria-hidden="true">
                {characterCount}/{MAX_PUBLICATION_LENGTH}
            </Box>

            <Box component="span" sx={visuallyHidden}>
                {characterCount} de {MAX_PUBLICATION_LENGTH} caracteres
                utilizados.
            </Box>
        </Typography>
    );
};
