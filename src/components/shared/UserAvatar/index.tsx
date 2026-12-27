
import { useState } from "react";

import Avatar from "@mui/material/Avatar";
import type { AvatarProps } from "@mui/material/Avatar";

interface UserAvatarProps extends Omit<AvatarProps, "src"> {
    src?: string | null;
    name?: string | null;
}

const UserAvatar = ({
    src,
    name,
    children,
    ...avatarProps
}: UserAvatarProps) => {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    // Normaliza os dados recebidos.
    const imageSrc = src?.trim() || undefined;
    const accessibleName = name?.trim() || "Usuário";

    // Obtém a inicial do nome para utilizar como fallback.
    const initials = accessibleName.charAt(0).toUpperCase();

    // Evita tentar carregar novamente uma imagem que já falhou.
    const shouldDisplayImage = imageSrc && failedSrc !== imageSrc;

    const handleImageError = () => {
        if (imageSrc) {
            setFailedSrc(imageSrc);
        }
    };

    return (
        <Avatar
            {...avatarProps}
            src={shouldDisplayImage ? imageSrc : undefined}
            alt={accessibleName}
            slotProps={{
                img: {
                    onError: handleImageError,
                },
            }}
        >
            {children ?? initials}
        </Avatar>
    );
};

export default UserAvatar;
