import { useMemo, useState } from "react";
import type { SyntheticEvent } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { Alert, Box, CircularProgress, Divider, Stack } from "@mui/material";

import { useAppSelector } from "../../app/store/hooks";

import {
    useGetUserQuery,
    useGetFollowersQuery,
    useFollowUserMutation,
    useUnfollowUserMutation,
} from "../../services/api/endpoints/usersApi";

import { useGetForYouFeedQuery } from "../../services/api/endpoints/tweetsApi";

import { ProfileHeader } from "./components/ProfileHeader";
import { ProfileTabs } from "./components/ProfileTabs";
import { ProfileTweets } from "./components/ProfileTweets";
import { ProfileReplies } from "./components/ProfileReplies";
import { ProfileMedia } from "./components/ProfileMedia";
import { ProfileLikes } from "./components/ProfileLikes";

export const Profile = () => {
    const navigate = useNavigate();

    const { userId } = useParams<{ userId: string }>();

    const authUser = useAppSelector((state) => state.auth.user);

    const [activeTab, setActiveTab] = useState(0);

    const [actionError, setActionError] = useState<string | null>(null);

    const {
        currentData: profile,
        isFetching: isProfileFetching,
        isLoading: isProfileLoading,
        isError: isProfileError,
    } = useGetUserQuery(userId ?? "", {
        skip: !authUser?.id || !userId,
    });

    const {
        data: followersData,
        isLoading: isFollowersLoading,
        isError: isFollowersError,
    } = useGetFollowersQuery(undefined, {
        skip: !authUser?.id,
    });

    const {
        data: allTweets,
        isLoading: isActivityLoading,
        isError: isActivityError,
    } = useGetForYouFeedQuery(undefined, {
        skip: !authUser?.id || (activeTab !== 1 && activeTab !== 3),
    });

    const [followUser, { isLoading: isFollowingLoading }] =
        useFollowUserMutation();

    const [unfollowUser, { isLoading: isUnfollowingLoading }] =
        useUnfollowUserMutation();

    const isOwnProfile = authUser?.id === profile?.id;

    const isFollowing =
        followersData?.followings.some((user) => user.id === profile?.id) ??
        false;

    const isActionLoading = isFollowingLoading || isUnfollowingLoading;

    const canManageFollow =
        Boolean(followersData) && !isFollowersError && !isFollowersLoading;

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const handleBack = () => {
        const historyIndex = window.history.state?.idx;

        if (typeof historyIndex === "number" && historyIndex > 0) {
            navigate(-1);
            return;
        }

        navigate("/", { replace: true });
    };

    const handleFollowToggle = async () => {
        if (
            !profile ||
            !authUser?.id ||
            isOwnProfile ||
            !canManageFollow ||
            isActionLoading
        ) {
            return;
        }

        setActionError(null);

        try {
            if (isFollowing) {
                await unfollowUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                    user: profile,
                }).unwrap();
            } else {
                await followUser({
                    userId: profile.id,
                    currentUserId: authUser.id,
                    user: profile,
                }).unwrap();
            }
        } catch {
            setActionError(
                "Não foi possível atualizar o relacionamento. Tente novamente.",
            );
        }
    };

    const userReplies = useMemo(() => {
        if (!allTweets || !profile) {
            return [];
        }

        return allTweets
            .flatMap((tweet) =>
                tweet.replies
                    .filter((reply) => reply.author.id === profile.id)
                    .map((reply) => ({
                        ...reply,
                        originalTweet: tweet,
                    })),
            )
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            );
    }, [allTweets, profile]);

    const likedTweets = useMemo(() => {
        if (!allTweets || !profile) {
            return [];
        }

        return allTweets
            .filter((tweet) =>
                tweet.likes.some((like) => like.author.id === profile.id),
            )
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            );
    }, [allTweets, profile]);

    if (!authUser) {
        return <Alert severity="warning">Usuário não autenticado.</Alert>;
    }

    if (isProfileLoading || (isProfileFetching && !profile)) {
        return (
            <Box
                component="output"
                aria-label="Carregando perfil"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 5,
                }}
            >
                <CircularProgress size={32} />
            </Box>
        );
    }

    if (isProfileError || !profile) {
        return (
            <Alert severity="error">Não foi possível carregar o perfil.</Alert>
        );
    }

    const tabContents = [
        <ProfileTweets
            key="tweets"
            tweets={profile.tweets}
            isOwnProfile={isOwnProfile}
        />,

        <ProfileReplies
            key="replies"
            replies={userReplies}
            isOwnProfile={isOwnProfile}
            isLoading={isActivityLoading}
            isError={isActivityError}
        />,

        <ProfileMedia key="media" />,

        <ProfileLikes
            key="likes"
            tweets={likedTweets}
            isOwnProfile={isOwnProfile}
            isLoading={isActivityLoading}
            isError={isActivityError}
        />,
    ];

    return (
        <Stack spacing={0}>
            <ProfileHeader
                profile={profile}
                isOwnProfile={isOwnProfile}
                isFollowing={isFollowing}
                isFollowLoading={isActionLoading}
                canManageFollow={canManageFollow}
                onBack={handleBack}
                onFollowToggle={handleFollowToggle}
            />

            {!isOwnProfile && isFollowersError && (
                <Alert severity="error" sx={{ m: 2 }}>
                    Não foi possível carregar seus relacionamentos.
                </Alert>
            )}

            {actionError && (
                <Alert severity="error" sx={{ m: 2 }}>
                    {actionError}
                </Alert>
            )}

            <Divider />

            <ProfileTabs activeTab={activeTab} onChange={handleTabChange} />

            {tabContents.map((content, tabIndex) => (
                <Box
                    key={tabIndex}
                    role="tabpanel"
                    id={`profile-tabpanel-${tabIndex}`}
                    aria-labelledby={`profile-tab-${tabIndex}`}
                    hidden={activeTab !== tabIndex}
                    tabIndex={activeTab === tabIndex ? 0 : -1}
                    sx={{
                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: -2,
                        },
                    }}
                >
                    {activeTab === tabIndex && content}
                </Box>
            ))}
        </Stack>
    );
};
