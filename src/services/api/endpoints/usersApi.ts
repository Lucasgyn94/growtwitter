import { api } from "../api";
import type { Tweet } from "./tweetsApi";

export interface UserProfile {
    id: string;
    name: string;
    imageUrl: string | null;
    username: string;
    createdAt: string,
    updatedAt: string,
    tweets: Tweet[];
}

interface UserResponse {
    success: boolean;
    message: string;
    data: UserProfile;
}

export const usersApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUser: builder.query<UserProfile, string>({
            query: (userId) => `/users/${userId}`,
            transformResponse: (response: UserResponse) => response.data,
        }),
    }),
});

export const { useGetUserQuery } = usersApi;