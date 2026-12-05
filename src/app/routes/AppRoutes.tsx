import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "../../pages/Login"
import { Profile } from "../../pages/Profile"
import { Explore } from "../../pages/Explore"
import Home from "../../pages/Home"
import { MainLayout } from "../layouts/MainLayout"
import { ProtectedRoute } from './ProtectedRoute';

export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                    <Route path="/" element={<Home />}/>
                    <Route path="/profile/:userId" element={<Profile />}/>
                    <Route path="/explore" element={<Explore />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}