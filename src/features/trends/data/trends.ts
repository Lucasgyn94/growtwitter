interface Trend {
    id: string;
    category: string;
    title: string;
}

export const trends: readonly Trend[] = [
    {
        id: "sports",
        category: "Esportes · Há 45 min",
        title: "Assunto sobre esportes",
    },
    {
        id: "brazil",
        category: "Assunto do Momento em Brasil",
        title: "Assunto do Momento",
    },
    {
        id: "music",
        category: "Música · Assunto do Momento",
        title: "Assunto sobre Música",
    },
    {
        id: "politics",
        category: "Política · Assunto do Momento",
        title: "Assunto sobre Política",
    },
    {
        id: "cinema",
        category: "Cinema · Assunto do Momento",
        title: "Assunto sobre Filmes e Cinema",
    },
    {
        id: "entertainment",
        category: "Entretenimento · Assunto do Momento",
        title: "Assunto sobre Entretenimento",
    },
    {
        id: "art-culture",
        category: "Arte & Cultura · Assunto do Momento",
        title: "Assunto sobre Arte & Cultura",
    },
    {
        id: "sao-paulo",
        category: "Assunto do Momento em São Paulo",
        title: "Assunto do Momento em São Paulo",
    },
    {
        id: "cinema-stars",
        category: "Estrelas do Cinema · Assunto do Momento",
        title: "Assunto sobre Estrelas do Cinema",
    },
];

export const sidebarTrends = trends.filter((trend) =>
    ["sports", "brazil", "music", "cinema", "entertainment"].includes(trend.id),
);
