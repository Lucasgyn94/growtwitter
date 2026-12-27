import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import "@fontsource-variable/karla";

import { App } from "./App";
import { AppThemeProvider } from "./app/providers/AppThemeProvider";
import { store, persistor } from "./app/store";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            <AppThemeProvider>
                <PersistGate loading={null} persistor={persistor}>
                    <App />
                </PersistGate>
            </AppThemeProvider>
        </Provider>
    </StrictMode>,
);
