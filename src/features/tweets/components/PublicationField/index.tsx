import type { ChangeEvent, Ref } from "react";

import { TextField } from "@mui/material";

import { MAX_PUBLICATION_LENGTH } from "../../constants/publication";

interface PublicationFieldProps {
    inputRef: Ref<HTMLTextAreaElement>;
    value: string;
    onChange: (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => void;
    placeholder: string;
    ariaLabel: string;
    describedBy: string;
    readOnly: boolean;
    minRows: number;
    marginTop?: number;
    lineHeight?: number;
}

export const PublicationField = ({
    inputRef,
    value,
    onChange,
    placeholder,
    ariaLabel,
    describedBy,
    readOnly,
    minRows,
    marginTop,
    lineHeight,
}: PublicationFieldProps) => {
    return (
        <TextField
            inputRef={inputRef}
            fullWidth
            multiline
            minRows={minRows}
            maxRows={8}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            variant="standard"
            slotProps={{
                input: {
                    disableUnderline: true,
                    readOnly,
                    sx: {
                        fontSize: 14,
                        fontWeight: 500,
                        lineHeight,
                        borderRadius: 0.5,

                        "&.Mui-focused": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: 4,
                        },
                    },
                },
                htmlInput: {
                    maxLength: MAX_PUBLICATION_LENGTH,
                    "aria-label": ariaLabel,
                    "aria-describedby": describedBy,
                },
            }}
            sx={{
                mt: marginTop,

                "& textarea::placeholder": {
                    color: "text.secondary",
                    opacity: 1,
                },
            }}
        />
    );
};
