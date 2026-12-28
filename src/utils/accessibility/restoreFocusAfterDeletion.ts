export function restoreFocusAfterDeletion(
    article: HTMLElement,
    target: HTMLElement | null,
    dialog: HTMLElement | null,
): () => void {
    const observer = new MutationObserver(restoreFocus);

    const timeoutId = window.setTimeout(cleanup, 5000);

    function cleanup() {
        observer.disconnect();

        window.clearTimeout(timeoutId);
    }

    function restoreFocus() {
        if (article.isConnected || dialog?.isConnected) {
            return;
        }

        cleanup();

        const activeElement = document.activeElement;

        // Evita interromper uma nova interação do usuário.
        if (
            activeElement &&
            activeElement !== document.body &&
            activeElement !== document.documentElement &&
            activeElement.isConnected
        ) {
            return;
        }

        const focusTarget = target?.isConnected
            ? target
            : document.querySelector<HTMLElement>("main");

        focusTarget?.focus();
    }

    observer.observe(document.body, {
        childList: true,
        subtree: true,
    });

    restoreFocus();

    return cleanup;
}
