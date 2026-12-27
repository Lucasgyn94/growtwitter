
import { useState } from "react";
import type { SyntheticEvent } from "react";

import {
    Alert,
    Box,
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
    } = useGetForYouFeedQuery(undefined, {
        skip: activeTab !== 0,
    });

    const {
        data: followingData,
        isLoading: isFollowingLoading,
        isError: isFollowingError,
    } = useGetFeedQuery(undefined, {
        skip: activeTab !== 1,
    });

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const tweets = activeTab === 0 ? forYouTweets : followingData?.data;

    const isLoading = activeTab === 0 ? isForYouLoading : isFollowingLoading;

    const isError = activeTab === 0 ? isForYouError : isFollowingError;

    return (
        <Box>
            <Box sx={{ p: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    Home
                </Typography>
            </Box>

            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
            >
                <Tab label="Para você" />
                <Tab label="Seguindo" />
            </Tabs>

            <Box>
                {isLoading && (
                    <Box
                        component="output"
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 4,
                        }}
                    >
                        <CircularProgress aria-label="Carregando tweets" />

                        <Typography
                            sx={{
                                position: "absolute",
                                width: 1,
                                height: 1,
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                            }}
                        >
                            Carregando tweets...
                        </Typography>
                    </Box>
                )}

                {isError && (
                    <Alert severity="error" sx={{ m: 2 }}>
                        Não foi possível carregar os tweets. Tente novamente.
                    </Alert>
                )}

                {!isLoading && !isError && tweets?.length === 0 && (
                    <Alert severity="info" sx={{ m: 2 }}>
                        Nenhum tweet encontrado.
                    </Alert>
                )}

                {!isLoading &&
                    !isError &&
                    tweets?.map((tweet) => (
                        <TweetCard key={tweet.id} tweet={tweet} />
                    ))}
            </Box>
        </Box>
    );
};

export default Home;
