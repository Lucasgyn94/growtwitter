import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthUser {
    id: string;
    name: string;
    username: string;
    imageUrl: string | null;
}

interface AuthCredentials {
    token: string;
    user: AuthUser;
}

interface AuthState {
    token: string | null;
    user: AuthUser | null;
}

const initialState: AuthState = {
    token: null,
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<AuthCredentials>) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
        },

        logout: (state) => {
            state.token = null;
            state.user = null;
        },
    },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
