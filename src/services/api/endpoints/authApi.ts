import { api } from "../api";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        authToken: string;
        authUser: {
            id: string;
            name: string;
            username: string;
            imageUrl: string | null;
        };
    };
}

export interface RegisterRequest {
    name: string;
    username: string;
    password: string;
    imageUrl?: string;
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    data: {
        id: string;
        name: string;
        username: string;
        imageUrl: string | null;
        createdAt: string;
        updatedAt: string;
    };
}

export const authApi = api.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<LoginResponse, LoginRequest>({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
        }),

        register: builder.mutation<RegisterResponse, RegisterRequest>({
            query: (userData) => ({
                url: "/auth/register",
                method: "POST",
                body: userData,
            }),
        }),
    }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
