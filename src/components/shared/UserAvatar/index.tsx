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

    const initials = name?.trim().charAt(0).toUpperCase() || "?";

    return (
        <Avatar
            {...avatarProps}
            src={src && failedSrc !== src ? src : undefined}
            alt={name || "Usuário"}
            slotProps={{
                img: {
                    onError: () => setFailedSrc(src ?? null),
                },
            }}
        >
            {children ?? initials}
        </Avatar>
    );
};

export default UserAvatar;
