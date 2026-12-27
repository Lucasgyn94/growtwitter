import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";
import { RouteAccessibility } from "./RouteAccessibility";

import { PageLoader } from "../../components/shared/PageLoader";

const Login = lazy(() =>
    import("../../pages/Login").then((module) => ({
        default: module.Login,
    })),
);

const Register = lazy(() =>
    import("../../pages/Register").then((module) => ({
        default: module.Register,
    })),
);

const Profile = lazy(() =>
    import("../../pages/Profile").then((module) => ({
        default: module.Profile,
    })),
);

const Explore = lazy(() =>
    import("../../pages/Explore").then((module) => ({
        default: module.Explore,
    })),
);

const Home = lazy(() => import("../../pages/Home"));

export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route
                        path="/login"
                        element={
                            <GuestRoute>
                                <Login />
                            </GuestRoute>
                        }
                    />

                    <Route
                        path="/register"
                        element={
                            <GuestRoute>
                                <Register />
                            </GuestRoute>
                        }
                    />

                    <Route
                        element={
                            <ProtectedRoute>
                                <MainLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route path="/" element={<Home />} />

                        <Route path="/profile/:userId" element={<Profile />} />

                        <Route path="/explore" element={<Explore />} />
                    </Route>
                </Routes>

                <RouteAccessibility />
            </Suspense>
        </BrowserRouter>
    );
};
