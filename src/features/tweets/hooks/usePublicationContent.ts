import { useState, type ChangeEvent } from "react";

import {
    MAX_PUBLICATION_LENGTH,
    PUBLICATION_LENGTH_WARNING,
} from "../constants/publication";

import type { PublicationCounterColor } from "../types/publication";

export function usePublicationContent() {
    const [content, setContent] = useState("");

    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const characterCount = content.length;

    const remainingCharacters = MAX_PUBLICATION_LENGTH - characterCount;

    const trimmedContent = content.trim();

    const isContentValid =
        trimmedContent.length > 0 && characterCount <= MAX_PUBLICATION_LENGTH;

    const counterColor: PublicationCounterColor =
        characterCount >= MAX_PUBLICATION_LENGTH
            ? "error.main"
            : characterCount >= PUBLICATION_LENGTH_WARNING
              ? "warning.main"
              : "text.secondary";

    const characterAnnouncement =
        remainingCharacters === 0
            ? `Limite de ${MAX_PUBLICATION_LENGTH} caracteres atingido.`
            : characterCount >= PUBLICATION_LENGTH_WARNING
              ? `Restam ${
                    MAX_PUBLICATION_LENGTH - PUBLICATION_LENGTH_WARNING
                } caracteres ou menos.`
              : "";

    const handleContentChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        setContent(event.target.value.slice(0, MAX_PUBLICATION_LENGTH));

        setErrorMessage(null);
    };

    const resetForm = () => {
        setContent("");
        setErrorMessage(null);
    };

    return {
        content,
        trimmedContent,
        errorMessage,
        setErrorMessage,
        characterCount,
        remainingCharacters,
        isContentValid,
        counterColor,
        characterAnnouncement,
        handleContentChange,
        resetForm,
    };
}
