import {
    Alert,
    Box,
    CircularProgress,
    Tab,
    Tabs,
    Typography
} from "@mui/material";

import { useState } from "react";
import type { SyntheticEvent } from "react";

import { useGetFeedQuery } from "../../services/api/endpoints/tweetsApi";
import TweetCard from "../../components/shared/TweetCard";

const Home = () => {
    const [activeTab, setActiveTab] = useState(0);

    const { data, isLoading, isError } = useGetFeedQuery();

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    return (
        <Box>
            {/* Cabeçalho */}
            <Box
                sx={{
                    padding: 2
                }}
            >
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: "bold"
                    }}
                >
                    Home
                </Typography>
            </Box>

            {/* Abas */}
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
            >
                <Tab label="Para você" />
                <Tab label="Seguindo" />
            </Tabs>

            {/* Feed */}
            <Box>
                {isLoading && (
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            padding: 4
                        }}
                    >
                        <CircularProgress />
                    </Box>
                )}

                {isError && (
                    <Alert
                        severity="error"
                        sx={{
                            m: 2
                        }}
                    >
                        Não foi possível carregar os tweets. Tente novamente.
                    </Alert>
                )}

                {!isLoading &&
                    !isError &&
                    data?.data.length === 0 && (
                        <Alert
                            severity="info"
                            sx={{
                                m: 2
                            }}
                        >
                            Nenhum tweet encontrado.
                        </Alert>
                    )}

                {!isLoading &&
                    !isError &&
                    data?.data.map((tweet) => (
                        <TweetCard
                            key={tweet.id}
                            tweet={tweet}
                        />
                    ))}
            </Box>
        </Box>
    );
};

export default Home;