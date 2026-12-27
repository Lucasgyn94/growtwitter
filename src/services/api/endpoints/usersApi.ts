
import { api } from "../api";
import type { Tweet } from "./tweetsApi";

// Dados básicos de um usuário.
export interface FollowUser {
    id: string;
    name: string;
    imageUrl: string | null;
    username: string;
    createdAt: string;
    updatedAt: string;
}

// Dados do perfil do usuário.
export interface UserProfile {
    id: string;
    name: string;
    imageUrl: string | null;
    username: string;
    createdAt: string;
    updatedAt: string;
    tweets: Tweet[];
    followers: FollowUser[];
    following: FollowUser[];
}

// Dados dos relacionamentos do usuário autenticado.
export interface FollowersData {
    followers: FollowUser[];
    followings: FollowUser[];
}

// Estrutura das respostas da API.
interface UserResponse {
    success: boolean;
    message: string;
    data: UserProfile;
}

interface UsersResponse {
    success: boolean;
    message: string;
    data: FollowUser[];
}

interface FollowersResponse {
    success: boolean;
    message: string;
    data: FollowersData;
}

interface FollowResponse {
    success: boolean;
    message: string;
}

// Dados enviados para seguir ou deixar de seguir.
interface FollowUserRequest {
    userId: string;
    currentUserId: string;
    user: FollowUser;
}

export const usersApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<FollowUser[], void>({
            query: () => "/users",
            transformResponse: (response: UsersResponse) => response.data,
            providesTags: ["Users"],
        }),

        getUser: builder.query<UserProfile, string>({
            query: (userId) => `/users/${userId}`,
            transformResponse: (response: UserResponse) => response.data,
            providesTags: (_result, _error, userId) => [
                { type: "UserProfile", id: userId },
            ],
        }),

        getFollowers: builder.query<FollowersData, void>({
            query: () => "/followers",
            transformResponse: (response: FollowersResponse) => response.data,
            providesTags: ["Followers"],
        }),

        followUser: builder.mutation<FollowResponse, FollowUserRequest>({
            query: ({ userId }) => ({
                url: "/followers",
                method: "POST",
                body: { userId },
            }),

            // Atualização otimista do cache.
            async onQueryStarted(
                { user },
                { dispatch, queryFulfilled },
            ) {
                const patchResult = dispatch(
                    usersApi.util.updateQueryData(
                        "getFollowers",
                        undefined,
                        (draft) => {
                            const alreadyFollowing = draft.followings.some(
                                (following) => following.id === user.id,
                            );

                            if (!alreadyFollowing) {
                                draft.followings.push(user);
                            }
                        },
                    ),
                );

                try {
                    await queryFulfilled;
                } catch {
                    // Reverte a atualização caso a API falhe.
                    patchResult.undo();
                }
            },

            invalidatesTags: (result, error, { userId, currentUserId }) =>
                result && !error
                    ? [
                          "Followers",
                          { type: "UserProfile", id: userId },
                          { type: "UserProfile", id: currentUserId },
                      ]
                    : [],
        }),

        unfollowUser: builder.mutation<FollowResponse, FollowUserRequest>({
            query: ({ userId }) => ({
                url: "/followers",
                method: "DELETE",
                body: { userId },
            }),

            // Atualização otimista do cache.
            async onQueryStarted(
                { userId },
                { dispatch, queryFulfilled },
            ) {
                const patchResult = dispatch(
                    usersApi.util.updateQueryData(
                        "getFollowers",
                        undefined,
                        (draft) => {
                            const followingIndex =
                                draft.followings.findIndex(
                                    (following) => following.id === userId,
                                );

                            if (followingIndex !== -1) {
                                draft.followings.splice(followingIndex, 1);
                            }
                        },
                    ),
                );

                try {
                    await queryFulfilled;
                } catch {
                    // Reverte a atualização caso a API falhe.
                    patchResult.undo();
                }
            },

            invalidatesTags: (result, error, { userId, currentUserId }) =>
                result && !error
                    ? [
                          "Followers",
                          { type: "UserProfile", id: userId },
                          { type: "UserProfile", id: currentUserId },
                      ]
                    : [],
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetUserQuery,
    useGetFollowersQuery,
    useFollowUserMutation,
    useUnfollowUserMutation,
} = usersApi;
