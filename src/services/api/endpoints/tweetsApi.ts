
import { api } from "../api";

export interface TweetAuthor {
    id: string;
    name: string;
    username: string;
    imageUrl: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface TweetLike {
    author: TweetAuthor;
    createdAt: string;
    updatedAt: string;
}

export interface TweetReply {
    id: string;
    content: string;
    type: "REPLY";
    createdAt: string;
    updatedAt: string;
    author: TweetAuthor;
    likes: TweetLike[];
}

export interface Tweet {
    id: string;
    content: string;
    type: "NORMAL";
    createdAt: string;
    updatedAt: string;
    author: TweetAuthor;
    replies: TweetReply[];
    likes: TweetLike[];
}

export interface FeedResponse {
    success: boolean;
    message: string;
    data: Tweet[];
}

export interface CreateTweetResponse {
    success: boolean;
    message: string;
    data: {
        id: string;
        content: string;
        type: "NORMAL";
        createdAt: string;
        updatedAt: string;
    };
}

export interface CreateTweetRequest {
    content: string;
}

interface LikeTweetRequest {
    tweetId: string;
}

export interface CreateReplyRequest {
    content: string;
    replyTo: string;
}

export interface CreateReplyResponse {
    success: boolean;
    message: string;
    data: {
        id: string;
        content: string;
        type: "REPLY";
        createdAt: string;
        updatedAt: string;
    };
}

interface UsersResponse {
    success: boolean;
    message: string;
    data: TweetAuthor[];
}

export const tweetsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        createTweet: builder.mutation<CreateTweetResponse, CreateTweetRequest>({
            query: (tweet) => ({
                url: "/tweets",
                method: "POST",
                body: tweet,
            }),
            invalidatesTags: ["Feed"],
        }),

        likeTweet: builder.mutation<void, LikeTweetRequest>({
            query: ({ tweetId }) => ({
                url: "/likes",
                method: "POST",
                body: { tweetId },
            }),
            invalidatesTags: ["Feed"],
        }),

        unlikeTweet: builder.mutation<void, LikeTweetRequest>({
            query: ({ tweetId }) => ({
                url: "/likes",
                method: "DELETE",
                body: { tweetId },
            }),
            invalidatesTags: ["Feed"],
        }),

        createReply: builder.mutation<CreateReplyResponse, CreateReplyRequest>({
            query: (reply) => ({
                url: "/replies",
                method: "POST",
                body: reply,
            }),
            invalidatesTags: ["Feed"],
        }),

        // Feed de usuários seguidos
        getFeed: builder.query<FeedResponse, void>({
            query: () => "/feed",
            providesTags: ["Feed"],
        }),

        // Feed geral: tweets de todos os usuários
        getForYouFeed: builder.query<Tweet[], void>({
            async queryFn(_arg, _queryApi, _extraOptions, fetchWithBQ) {
                const usersResult = await fetchWithBQ("/users");

                if (usersResult.error) {
                    return { error: usersResult.error };
                }

                const users = (usersResult.data as UsersResponse).data;

                const tweets: Tweet[] = [];

                for (const user of users) {
                    const result = await fetchWithBQ(
                        `/users/${user.id}/tweets`,
                    );

                    if (result.error) {
                        return { error: result.error };
                    }

                    const response = result.data as FeedResponse;

                    tweets.push(...response.data);
                }

                tweets.sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime(),
                );

                return { data: tweets };
            },
            providesTags: ["Feed"],
        }),
    }),
});

export const {
    useCreateTweetMutation,
    useCreateReplyMutation,
    useLikeTweetMutation,
    useUnlikeTweetMutation,
    useGetFeedQuery,
    useGetForYouFeedQuery,
} = tweetsApi;
