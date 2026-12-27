import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Link,
    TextField,
    Typography,
} from "@mui/material";

import { AuthLayout } from "../../app/layouts/AuthLayout";

import { PasswordField } from "../../features/auth/components/PasswordField";

import { registerSchema } from "../../features/auth/schemas/registerSchema";
import type { RegisterFormData } from "../../features/auth/schemas/registerSchema";

import { useRegisterMutation } from "../../services/api/endpoints/authApi";

export const Register = () => {
    const [registerError, setRegisterError] = useState<string | null>(null);

    const navigate = useNavigate();

    const [registerUser, { isLoading }] = useRegisterMutation();

    const {
        register,
        handleSubmit,
        setError,
        setFocus,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            username: "",
            password: "",
            confirmPassword: "",
        },
    });

    const isBusy = isLoading || isSubmitting;

    const onSubmit = async (data: RegisterFormData) => {
        setRegisterError(null);

        try {
            await registerUser({
                name: data.name,
                username: data.username,
                password: data.password,
            }).unwrap();

            navigate("/login", {
                replace: true,
                state: {
                    registrationSuccess: true,
                    username: data.username,
                },
            });
        } catch (error) {
            if (
                typeof error === "object" &&
                error !== null &&
                "status" in error
            ) {
                switch (error.status) {
                    case 409:
                        setError("username", {
                            type: "server",
                            message: "Este nome de usuário já está em uso.",
                        });
                        return;

                    case 400:
                        setRegisterError(
                            "Verifique os dados informados e tente novamente.",
                        );
                        return;

                    case "FETCH_ERROR":
                    case "TIMEOUT_ERROR":
                        setRegisterError(
                            "Não foi possível conectar ao servidor. Tente novamente.",
                        );
                        return;

                    case 500:
                        setRegisterError(
                            "Ocorreu um erro no servidor. Tente novamente mais tarde.",
                        );
                        return;
                }
            }

            setRegisterError(
                "Não foi possível realizar o cadastro. Tente novamente.",
            );
        }
    };

    const { ref: nameRef, ...nameField } = register("name");

    const { ref: usernameRef, ...usernameField } = register("username");

    const { ref: passwordRef, ...passwordField } = register("password");

    const { ref: confirmPasswordRef, ...confirmPasswordField } =
        register("confirmPassword");

    return (
        <AuthLayout>
            <Box
                component="form"
                aria-labelledby="register-heading"
                aria-busy={isBusy}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}
            >
                <Box
                    sx={{
                        textAlign: "center",
                        mb: 1,
                    }}
                >
                    <Typography
                        id="register-heading"
                        component="h1"
                        variant="h5"
                        sx={{
                            fontWeight: 800,
                            fontSize: {
                                xs: "1.375rem",
                                sm: "1.5rem",
                            },
                        }}
                    >
                        Criar sua conta
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mt: 0.75,
                        }}
                    >
                        Faça parte da comunidade Growtwitter.
                    </Typography>
                </Box>

                {registerError && (
                    <Alert severity="error">{registerError}</Alert>
                )}

                <TextField
                    id="register-name"
                    label="Nome completo"
                    placeholder="Digite seu nome completo"
                    variant="outlined"
                    fullWidth
                    required
                    disabled={isBusy}
                    {...nameField}
                    inputRef={nameRef}
                    error={Boolean(errors.name)}
                    helperText={errors.name?.message}
                    autoComplete="name"
                />

                <TextField
                    id="register-username"
                    label="Nome de usuário"
                    placeholder="Escolha seu nome de usuário"
                    variant="outlined"
                    fullWidth
                    required
                    disabled={isBusy}
                    {...usernameField}
                    inputRef={usernameRef}
                    error={Boolean(errors.username)}
                    helperText={errors.username?.message}
                    autoComplete="username"
                />

                <PasswordField
                    id="register-password"
                    label="Senha"
                    placeholder="Crie uma senha"
                    required
                    disabled={isBusy}
                    {...passwordField}
                    inputRef={passwordRef}
                    error={Boolean(errors.password)}
                    helperText={
                        errors.password?.message ??
                        "Utilize pelo menos 5 caracteres."
                    }
                    autoComplete="new-password"
                />

                <PasswordField
                    id="register-confirm-password"
                    label="Confirmar senha"
                    placeholder="Digite sua senha novamente"
                    required
                    disabled={isBusy}
                    {...confirmPasswordField}
                    inputRef={confirmPasswordRef}
                    error={Boolean(errors.confirmPassword)}
                    helperText={errors.confirmPassword?.message}
                    autoComplete="new-password"
                />

                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disableElevation
                    disabled={isBusy}
                    startIcon={
                        isBusy ? (
                            <CircularProgress
                                size={18}
                                color="inherit"
                                aria-hidden="true"
                            />
                        ) : undefined
                    }
                    sx={{
                        minHeight: 48,
                        borderRadius: 2,
                        fontWeight: 700,
                        textTransform: "none",
                        fontSize: "1rem",
                        mt: 0.5,
                    }}
                >
                    {isBusy ? "Criando conta..." : "Criar conta"}
                </Button>

                {errors.username?.type === "server" && !isBusy && (
                    <Button
                        type="button"
                        variant="text"
                        onClick={() => setFocus("username")}
                        sx={{
                            textTransform: "none",
                        }}
                    >
                        Escolher outro nome de usuário
                    </Button>
                )}

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        textAlign: "center",
                        lineHeight: 1.6,
                    }}
                >
                    Já possui uma conta?{" "}
                    <Link
                        component={RouterLink}
                        to="/login"
                        underline="hover"
                        sx={{
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                        }}
                    >
                        Entrar
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
};
