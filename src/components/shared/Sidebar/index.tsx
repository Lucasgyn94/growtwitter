
import { Box, Button, Stack, Typography } from '@mui/material';
import { HomeOutlined, PersonOutlined, Tag } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';

import { useAppSelector } from '../../../app/store/hooks';
import { SidebarAccount } from './SidebarAccount';

interface SidebarProps {
    onLogout: () => void;
    onCreateTweet: () => void;
}

export const Sidebar = ({ onLogout, onCreateTweet }: SidebarProps) => {
    const user = useAppSelector((state) => state.auth.user);

    const navigationItems = [
        {
            label: 'Página Inicial',
            path: '/',
            icon: <HomeOutlined />,
        },
        {
            label: 'Explorar',
            path: '/explore',
            icon: <Tag />,
        },
        {
            label: 'Perfil',
            path: user ? `/profile/${user.id}` : '/',
            icon: <PersonOutlined />,
        },
    ];

    return (
        <Box
            component="aside"
            sx={{
                width: 285,
                height: '100vh',
                position: 'sticky',
                top: 0,
                alignSelf: 'flex-start',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                borderRight: 1,
                borderColor: 'divider',
                px: 2,
                py: 2,
                overflowY: 'auto',
            }}
        >
            <Box>
                {/* Logotipo */}
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 'bold',
                        marginBottom: 2,
                    }}
                >
                    grow
                    <Box component="span" sx={{ color: 'primary.main' }}>
                        tweet
                    </Box>
                </Typography>

                {/* Navegação principal */}
                <Stack
                    component="nav"
                    aria-label="Navegação principal"
                    spacing={0.5}
                >
                    {navigationItems.map((item) => (
                        <Button
                            key={item.path}
                            component={NavLink}
                            to={item.path}
                            end={item.path === '/'}
                            startIcon={item.icon}
                            sx={{
                                justifyContent: 'flex-start',
                                borderRadius: 5,
                                color: 'text.primary',
                                textTransform: 'none',
                                fontWeight: 400,
                                '&.active': {
                                    fontWeight: 'bold',
                                    backgroundColor: 'action.selected',
                                },
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Stack>

                {/* Publicação */}
                <Button
                    variant="contained"
                    fullWidth
                    onClick={onCreateTweet}
                    sx={{
                        mt: 2,
                        borderRadius: 5,
                        textTransform: 'none',
                    }}
                >
                    Tweetar
                </Button>
            </Box>

            {/* Perfil e opções de conta */}
            <SidebarAccount onLogout={onLogout} />
        </Box>
    );
};
