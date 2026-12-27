import { useEffect, useRef } from "react";
import { matchPath, useLocation } from "react-router-dom";

const getPageTitle = (pathname: string): string => {
    if (pathname === "/") {
        return "Página Inicial | Growtwitter";
    }

    if (pathname === "/explore") {
        return "Explorar | Growtwitter";
    }

    if (matchPath("/profile/:userId", pathname)) {
        return "Perfil | Growtwitter";
    }

    if (pathname === "/login") {
        return "Entrar | Growtwitter";
    }

    if (pathname === "/register") {
        return "Cadastre-se | Growtwitter";
    }

    return "Growtwitter - Compartilhe suas ideias";
};

export const RouteAccessibility = () => {
    const { pathname } = useLocation();

    const previousPathname = useRef(pathname);

    useEffect(() => {
        document.title = getPageTitle(pathname);

        if (previousPathname.current === pathname) {
            return;
        }

        previousPathname.current = pathname;

        const main = document.querySelector<HTMLElement>("main");

        if (!main) {
            return;
        }

        if (!main.hasAttribute("tabindex")) {
            main.setAttribute("tabindex", "-1");
        }

        main.focus({
            preventScroll: true,
        });
    }, [pathname]);

    return null;
};
