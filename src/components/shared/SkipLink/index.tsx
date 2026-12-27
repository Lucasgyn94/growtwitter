import type { MouseEvent } from "react";

import { Link } from "@mui/material";

interface SkipLinkProps {
    targetId: string;
    label?: string;
}

export const SkipLink = ({
    targetId,
    label = "Ir para o conteúdo principal",
}: SkipLinkProps) => {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        const target = document.getElementById(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.focus();
        target.scrollIntoView({
            block: "start",
        });
    };

    return (
        <Link
            href={`#${targetId}`}
            onClick={handleClick}
            underline="none"
            sx={{
                position: "fixed",
                top: 8,
                left: 8,
                zIndex: (theme) => theme.zIndex.tooltip + 1,

                width: 1,
                height: 1,
                padding: 0,
                overflow: "hidden",
                clipPath: "inset(50%)",
                whiteSpace: "nowrap",

                backgroundColor: "primary.main",
                color: "primary.contrastText",
                borderRadius: 2,
                fontWeight: 700,

                "&:focus": {
                    width: "auto",
                    height: "auto",
                    maxWidth: "calc(100vw - 16px)",
                    px: 2,
                    py: 1.5,
                    overflow: "visible",
                    clipPath: "none",
                    whiteSpace: "normal",
                    outline: "2px solid",
                    outlineColor: "text.primary",
                    outlineOffset: 2,
                },
            }}
        >
            {label}
        </Link>
    );
};
