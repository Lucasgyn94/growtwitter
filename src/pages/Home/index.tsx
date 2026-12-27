import { useState } from "react";
import type { SyntheticEvent } from "react";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";

import {
    useGetFeedQuery,
    useGetForYouFeedQuery,
} from "../../services/api/endpoints/tweetsApi";

import TweetCard from "../../components/shared/TweetCard";

const Home = () => {
    const [activeTab, setActiveTab] = useState(0);

    const {
        data: forYouTweets,
        isLoading: isForYouLoading,
        isError: isForYouError,
        isFetching: isForYouFetching,
        refetch: refetchForYou,
    } = useGetForYouFeedQuery(undefined, {
        skip: activeTab !== 0,
    });

    const {
        data: followingData,
        isLoading: isFollowingLoading,
        isError: isFollowingError,
        isFetching: isFollowingFetching,
        refetch: refetchFollowing,
    } = useGetFeedQuery(undefined, {
        skip: activeTab !== 1,
    });

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const tweets = activeTab === 0 ? forYouTweets : followingData?.data;

    const isLoading = activeTab === 0 ? isForYouLoading : isFollowingLoading;

    const isError = activeTab === 0 ? isForYouError : isFollowingError;

    const isFetching = activeTab === 0 ? isForYouFetching : isFollowingFetching;

    const handleRetry = () => {
        if (activeTab === 0) {
            refetchForYou();
        } else {
            refetchFollowing();
        }
    };

    return (
        <Box>
            {/* Cabeçalho da página */}
            <Box component="header" sx={{ p: 2 }}>
                <Typography
                    component="h1"
                    variant="h5"
                    sx={{
                        fontWeight: "bold",
                        lineHeight: 1.3,
                    }}
                >
                    Página Inicial
                </Typography>
            </Box>

            {/* Navegação entre os feeds */}
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                aria-label="Feeds de publicações"
                sx={{
                    borderBottom: 1,
                    borderColor: "divider",

                    "& .MuiTab-root": {
                        minHeight: 52,
                        textTransform: "none",
                        fontWeight: 500,
                        fontSize: "0.9375rem",
                        color: "text.secondary",

                        "&:hover": {
                            backgroundColor: "action.hover",
                        },

                        "&.Mui-selected": {
                            fontWeight: "bold",
                            color: "text.primary",
                        },

                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: -2,
                        },
                    },

                    "& .MuiTabs-indicator": {
                        height: 3,
                        borderRadius: "3px 3px 0 0",
                    },
                }}
            >
                <Tab
                    label="Para você"
                    id="home-tab-0"
                    aria-controls="home-tabpanel-0"
                />

                <Tab
                    label="Seguindo"
                    id="home-tab-1"
                    aria-controls="home-tabpanel-1"
                />
            </Tabs>

            {/* Painel do feed ativo */}
            <Box
                key={activeTab}
                role="tabpanel"
                id={`home-tabpanel-${activeTab}`}
                aria-labelledby={`home-tab-${activeTab}`}
                aria-busy={isFetching}
                tabIndex={0}
                sx={{
                    "&:focus-visible": {
                        outline: "2px solid",
                        outlineColor: "primary.main",
                        outlineOffset: -2,
                    },
                }}
            >
                {/* Estado de carregamento */}
                {isLoading && (
                    <Box
                        component="output"
                        aria-live="polite"
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 4,
                        }}
                    >
                        <CircularProgress aria-hidden="true" />

                        <Typography
                            sx={{
                                position: "absolute",
                                width: "1px",
                                height: "1px",
                                p: 0,
                                m: "-1px",
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                                border: 0,
                            }}
                        >
                            Carregando tweets...
                        </Typography>
                    </Box>
                )}

                {/* Estado de erro */}
                {isError && (
                    <Alert
                        severity="error"
                        sx={{ m: 2 }}
                        action={
                            <Button
                                color="inherit"
                                size="small"
                                onClick={handleRetry}
                                disabled={isFetching}
                                startIcon={
                                    isFetching ? (
                                        <CircularProgress
                                            size={14}
                                            color="inherit"
                                            aria-hidden="true"
                                        />
                                    ) : undefined
                                }
                            >
                                {isFetching
                                    ? "Tentando..."
                                    : "Tentar novamente"}
                            </Button>
                        }
                    >
                        Não foi possível carregar os tweets.
                    </Alert>
                )}

                {/* Estado de feed vazio */}
                {!isLoading && !isError && tweets?.length === 0 && (
                    <Box
                        sx={{
                            px: 3,
                            py: 6,
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            component="h2"
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                mb: 1,
                            }}
                        >
                            Nenhuma publicação por aqui
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            {activeTab === 0
                                ? "Ainda não há publicações disponíveis."
                                : "Siga outros usuários ou publique um tweet para movimentar seu feed."}
                        </Typography>
                    </Box>
                )}

                {/* Listagem das publicações */}
                {!isLoading &&
                    !isError &&
                    tweets?.map((tweet) => (
                        <TweetCard key={tweet.id} tweet={tweet} />
                    ))}
            </Box>

            {/* Painel correspondente à aba inativa */}
            <Box
                role="tabpanel"
                id={`home-tabpanel-${activeTab === 0 ? 1 : 0}`}
                aria-labelledby={`home-tab-${activeTab === 0 ? 1 : 0}`}
                hidden
            />
        </Box>
    );
};

export default Home;
