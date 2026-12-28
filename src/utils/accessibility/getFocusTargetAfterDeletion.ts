export function getFocusTargetAfterDeletion(
    article: HTMLElement,
): HTMLElement | null {
    const container = article.parentElement;

    if (container) {
        const articles = Array.from(container.children).filter(
            (element): element is HTMLElement =>
                element instanceof HTMLElement &&
                element.matches("article[data-tweet-id]"),
        );

        const currentIndex = articles.indexOf(article);

        if (currentIndex !== -1) {
            const nextArticle = articles[currentIndex + 1];

            const previousArticle = articles[currentIndex - 1];

            if (nextArticle) {
                return nextArticle;
            }

            if (previousArticle) {
                return previousArticle;
            }
        }
    }

    return document.querySelector<HTMLElement>("main");
}
