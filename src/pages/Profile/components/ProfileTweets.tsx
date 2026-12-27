import type { ComponentProps } from "react";

import { Stack } from "@mui/material";

import TweetCard from "../../../components/shared/TweetCard";

import { ProfileEmptyState } from "./ProfileEmptyState";

type Tweet = ComponentProps<typeof TweetCard>["tweet"];

interface ProfileTweetsProps {
    tweets: Tweet[];
    isOwnProfile: boolean;
}

export function ProfileTweets({ tweets, isOwnProfile }: ProfileTweetsProps) {
    if (tweets.length === 0) {
        return (
            <ProfileEmptyState
                title={
                    isOwnProfile
                        ? "Ainda não fez nenhum growtweet?"
                        : "Nenhum growtweet por aqui"
                }
                description={
                    isOwnProfile
                        ? "Não esqueça! Para que as pessoas possam interagir com as suas publicações, você precisa... publicar."
                        : "Quando você publicar algum tweet, ele será exibido aqui."
                }
            />
        );
    }

    return (
        <Stack spacing={0}>
            {tweets.map((tweet) => (
                <TweetCard key={tweet.id} tweet={tweet} />
            ))}
        </Stack>
    );
}
