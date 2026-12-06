
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
    persistReducer,
    persistStore,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from "redux-persist";

import authReducer from "./slices/authSlice";
import { api } from "../../services/api/api";

// Adaptador de armazenamento usando localStorage
const storage = {
    getItem: (key: string) =>
        Promise.resolve(window.localStorage.getItem(key)),

    setItem: (key: string, value: string) =>
        Promise.resolve(window.localStorage.setItem(key, value)),

    removeItem: (key: string) =>
        Promise.resolve(window.localStorage.removeItem(key)),
};

// Configuração da persistência
const persistConfig = {
    key: "root",
    storage,
    whitelist: ["auth"],
};

// Combinação dos reducers.
const rootReducer = combineReducers({
    auth: authReducer,
    [api.reducerPath]: api.reducer,
});

// Aplicação da persistência
const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

// Configuração da store.
export const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
            },
        }).concat(api.middleware),
});

// Persistor responsável pela reidratação
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
