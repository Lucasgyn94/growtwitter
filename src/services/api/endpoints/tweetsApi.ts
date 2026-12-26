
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

export interface DeleteTweetResponse {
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
            invalidatesTags: (result, error) =>
                result && !error ? ["Feed", "UserProfile"] : [],
        }),

        deleteTweet: builder.mutation<DeleteTweetResponse, string>({
            query: (tweetId) => ({
                url: `/tweets/${tweetId}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error) =>
                result && !error ? ["Feed", "UserProfile"] : [],
        }),

        likeTweet: builder.mutation<void, LikeTweetRequest>({
            query: ({ tweetId }) => ({
                url: "/likes",
                method: "POST",
                body: { tweetId },
            }),
            invalidatesTags: (_result, error) =>
                error ? [] : ["Feed", "UserProfile"],
        }),

        unlikeTweet: builder.mutation<void, LikeTweetRequest>({
            query: ({ tweetId }) => ({
                url: "/likes",
                method: "DELETE",
                body: { tweetId },
            }),
            invalidatesTags: (_result, error) =>
                error ? [] : ["Feed", "UserProfile"],
        }),

        createReply: builder.mutation<CreateReplyResponse, CreateReplyRequest>({
            query: (reply) => ({
                url: "/replies",
                method: "POST",
                body: reply,
            }),
            invalidatesTags: (result, error) =>
                result && !error ? ["Feed", "UserProfile"] : [],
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

                // Busca dos tweets de todos os usuários em paralelo.
                const results = await Promise.all(
                    users.map((user) =>
                        fetchWithBQ(`/users/${user.id}/tweets`),
                    ),
                );

                const tweets: Tweet[] = [];

                for (const result of results) {
                    if (result.error) {
                        return { error: result.error };
                    }

                    const response = result.data as FeedResponse;

                    tweets.push(...response.data);
                }

                // Ordenação dos tweets do mais recente para o mais antigo.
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
    useDeleteTweetMutation,
    useCreateReplyMutation,
    useLikeTweetMutation,
    useUnlikeTweetMutation,
    useGetFeedQuery,
    useGetForYouFeedQuery,
} = tweetsApi;
