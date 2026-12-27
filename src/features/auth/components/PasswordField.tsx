import { useState } from "react";

import { IconButton, InputAdornment, TextField } from "@mui/material";

import type { TextFieldProps } from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

type PasswordFieldProps = Omit<TextFieldProps, "type" | "slotProps">;

export const PasswordField = (props: PasswordFieldProps) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = () => {
        setShowPassword((previous) => !previous);
    };

    return (
        <TextField
            fullWidth
            variant="outlined"
            {...props}
            type={showPassword ? "text" : "password"}
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                type="button"
                                edge="end"
                                disabled={props.disabled}
                                aria-label={
                                    showPassword
                                        ? "Ocultar senha"
                                        : "Mostrar senha"
                                }
                                onClick={handleTogglePassword}
                                onMouseDown={(event) => event.preventDefault()}
                            >
                                {showPassword ? (
                                    <VisibilityOffOutlinedIcon />
                                ) : (
                                    <VisibilityOutlinedIcon />
                                )}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
};
