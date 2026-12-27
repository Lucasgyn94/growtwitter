import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
    BaseQueryFn,
    FetchArgs,
    FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

import type { RootState } from "../../app/store";
import { logout } from "../../app/store/slices/authSlice";

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,

    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).auth.token;

        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }

        return headers;
    },
});

// Tratamento centralizado de erros de autenticação.
const baseQueryWithAuthHandling: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, apiContext, extraOptions) => {
    const token = (apiContext.getState() as RootState).auth.token;
    const currentToken = (apiContext.getState() as RootState).auth.token;

    const result = await baseQuery(args, apiContext, extraOptions);

    // Encerra a sessão quando a API rejeitar um token autenticado.
    if (result.error?.status === 401 && token && TOKEN === currentToken) {
        apiContext.dispatch(logout());

        // Limpa os dados armazenados pelo RTK Query.
        apiContext.dispatch(api.util.resetApiState());
    }

    return result;
};

export const api = createApi({
    reducerPath: "api",

    baseQuery: baseQueryWithAuthHandling,

    tagTypes: ["Feed", "Followers", "UserProfile", "Users"],

    endpoints: () => ({}),
});
