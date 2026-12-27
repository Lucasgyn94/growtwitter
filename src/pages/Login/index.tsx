import { useEffect, useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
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

import { loginSchema } from "../../features/auth/schemas/loginSchema";
import type { LoginFormData } from "../../features/auth/schemas/loginSchema";

import { useLoginMutation } from "../../services/api/endpoints/authApi";

import { useAppDispatch } from "../../app/store/hooks";
import { setCredentials } from "../../app/store/slices/authSlice";

interface LoginLocationState {
    registrationSuccess?: boolean;
    username?: string;
}

export const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();

    const locationState = location.state as LoginLocationState | null;

    const registrationSuccess = locationState?.registrationSuccess === true;

    const registeredUsername =
        registrationSuccess && typeof locationState?.username === "string"
            ? locationState.username
            : "";

    const [loginError, setLoginError] = useState<string | null>(null);

    const [successMessage, setSuccessMessage] = useState<string | null>(
        registrationSuccess
            ? "Conta criada com sucesso! Entre com suas credenciais."
            : null,
    );

    const [login, { isLoading }] = useLoginMutation();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: registeredUsername,
            password: "",
        },
    });

    const isBusy = isLoading || isSubmitting;

    useEffect(() => {
        if (registrationSuccess) {
            navigate("/login", {
                replace: true,
                state: null,
            });
        }
    }, [registrationSuccess, navigate]);

    const onSubmit = async (data: LoginFormData) => {
        setLoginError(null);
        setSuccessMessage(null);

        try {
            const response = await login(data).unwrap();

            dispatch(
                setCredentials({
                    token: response.data.authToken,
                    user: response.data.authUser,
                }),
            );

            navigate("/", { replace: true });
        } catch (error) {
            if (
                typeof error === "object" &&
                error !== null &&
                "status" in error
            ) {
                switch (error.status) {
                    case 401:
                    case 404:
                        setLoginError("Nome de usuário ou senha inválidos.");
                        return;

                    case 400:
                        setLoginError(
                            "Verifique os dados informados e tente novamente.",
                        );
                        return;

                    case "FETCH_ERROR":
                    case "TIMEOUT_ERROR":
                        setLoginError(
                            "Não foi possível conectar ao servidor. Tente novamente.",
                        );
                        return;

                    case 500:
                        setLoginError(
                            "Ocorreu um erro no servidor. Tente novamente mais tarde.",
                        );
                        return;
                }
            }

            setLoginError(
                "Não foi possível realizar o login. Tente novamente.",
            );
        }
    };

    const { ref: usernameRef, ...usernameField } = register("username");

    const { ref: passwordRef, ...passwordField } = register("password");

    return (
        <AuthLayout>
            <Box
                component="form"
                aria-labelledby="login-heading"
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
                        id="login-heading"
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
                        Entrar no Growtwitter
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mt: 0.75,
                        }}
                    >
                        Bem-vindo de volta! Entre na sua conta.
                    </Typography>
                </Box>

                {successMessage && (
                    <Alert
                        severity="success"
                        onClose={() => setSuccessMessage(null)}
                        closeText="Fechar mensagem"
                    >
                        {successMessage}
                    </Alert>
                )}

                {loginError && <Alert severity="error">{loginError}</Alert>}

                <TextField
                    id="login-username"
                    label="Nome de usuário"
                    placeholder="Digite seu nome de usuário"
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
                    id="login-password"
                    label="Senha"
                    placeholder="Digite sua senha"
                    required
                    disabled={isBusy}
                    {...passwordField}
                    inputRef={passwordRef}
                    error={Boolean(errors.password)}
                    helperText={errors.password?.message}
                    autoComplete="current-password"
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
                    {isBusy ? "Entrando..." : "Entrar"}
                </Button>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        textAlign: "center",
                        lineHeight: 1.6,
                    }}
                >
                    Ainda não possui uma conta?{" "}
                    <Link
                        component={RouterLink}
                        to="/register"
                        underline="hover"
                        sx={{
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                        }}
                    >
                        Cadastre-se
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
};
