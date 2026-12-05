
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { loginSchema } from '../../features/auth/schemas/loginSchema';
import type { LoginFormData } from '../../features/auth/schemas/loginSchema';

import {
    Alert,
    Box,
    Button,
    TextField,
    Typography
} from '@mui/material';

import { useLoginMutation } from '../../services/api/endpoints/authApi';

import { useAppDispatch } from '../../app/store/hooks';
import { setCredentials } from '../../app/store/slices/authSlice';

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const Login = () => {

    const [loginError, setLoginError] = useState<string | null>(null);

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const [login, { isLoading }] = useLoginMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setLoginError(null);
        try {
            const response = await login(data).unwrap();

            dispatch(
                setCredentials({
                    token: response.data.authToken,
                    user: response.data.authUser,
                })
            );
            navigate('/');
        } catch (error) {
            console.error('Erro ao realizar login', error);
            setLoginError('Não foi possível realizar o login. Verifique suas credenciais.');
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'background.default',
                padding: 2,
            }}
        >
            {/* Cartão principal */}
            <Box

                sx={{
                    width: '100%',
                    maxWidth: '1000px',
                    minHeight: {
                        xs: 'auto',
                        md: '270px',
                    },
                    display: 'flex',
                    flexDirection: {
                        xs: 'column',
                        md: 'row',
                    },
                    backgroundColor: 'background.paper',
                    borderRadius: 2,
                    overflow: 'hidden',
                }}
            >
                {/* Painel esquerdo */}
                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        backgroundColor: 'primary.main',
                        padding: {
                            xs: 3,
                            md: 4,
                        },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 'bold' }}
                        gutterBottom
                    >
                        Growtwitter
                    </Typography>

                    <Typography
                        variant="caption"
                        sx={{ display: 'block' }}
                        gutterBottom
                    >
                        Trabalho final do bloco intermediário
                    </Typography>

                    <Typography variant="body1">
                        O Growtwitter é a plataforma definitiva para todos
                        os apaixonados por redes sociais que buscam uma
                        experiência familiar e poderosa, semelhante ao
                        Twitter, mas com um toque único. Seja parte desta
                        comunidade que valoriza a liberdade de expressão,
                        a conexão com pessoas de todo o mundo e a
                        disseminação de ideias.
                    </Typography>
                </Box>

                {/* Painel direito */}
                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        padding: {
                            xs: 3,
                            md: 4,
                        },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 2,
                    }}
                >
                    <Typography
                        variant="h5"
                        sx={{
                            color: 'text.primary',
                            fontWeight: 'bold',
                            textAlign: 'center',
                        }}
                        gutterBottom
                    >
                        Entrar no Growtwitter
                    </Typography>
                    {loginError && (
                        <Alert severity='error'>
                            {loginError}
                        </Alert>
                    )}

                    <TextField
                        label="Username"
                        variant="outlined"
                        fullWidth
                        {...register('username')}
                        error={Boolean(errors.username)}
                        helperText={errors.username?.message}
                        autoComplete="username"
                    />

                    <TextField
                        label="Password"
                        type="password"
                        variant="outlined"
                        fullWidth
                        {...register('password')}
                        error={Boolean(errors.password)}
                        helperText={errors.password?.message}
                        autoComplete="current-password"
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={isLoading}
                    >
                        {isLoading ? 'Entrando...' : 'Entrar'}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};
