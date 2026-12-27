import { useState } from "react";
import type { SyntheticEvent } from "react";

import { Box, Tab, Tabs, Typography } from "@mui/material";

import { ExploreTrends } from "./components/ExploreTrends";
import { ExplorePeople } from "./components/ExplorePeople";

const EXPLORE_TABS = {
    FOR_YOU: 0,
    PEOPLE: 1,
} as const;

export const Explore = () => {
    const [activeTab, setActiveTab] = useState<number>(EXPLORE_TABS.FOR_YOU);

    const [hasVisitedPeople, setHasVisitedPeople] = useState(false);

    const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);

        if (newValue === EXPLORE_TABS.PEOPLE) {
            setHasVisitedPeople(true);
        }
    };

    return (
        <Box>
            {/* Cabeçalho da página */}
            <Box component="header" sx={{ p: 2 }}>
                <Typography
                    component="h1"
                    variant="h5"
                    sx={{
                        fontWeight: "bold",
                        lineHeight: 1.3,
                    }}
                >
                    Explorar
                </Typography>
            </Box>

            {/* Navegação entre as abas */}
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                aria-label="Conteúdos da página Explorar"
                sx={{
                    borderBottom: 1,
                    borderColor: "divider",

                    "& .MuiTab-root": {
                        minHeight: 52,
                        textTransform: "none",
                        fontWeight: 500,
                        fontSize: "0.9375rem",
                        color: "text.secondary",

                        "&:hover": {
                            backgroundColor: "action.hover",
                        },

                        "&.Mui-selected": {
                            fontWeight: "bold",
                            color: "text.primary",
                        },

                        "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: -2,
                        },
                    },

                    "& .MuiTabs-indicator": {
                        height: 3,
                        borderRadius: "3px 3px 0 0",
                    },
                }}
            >
                <Tab
                    label="Para você"
                    id="explore-tab-0"
                    aria-controls="explore-tabpanel-0"
                />

                <Tab
                    label="Pessoas"
                    id="explore-tab-1"
                    aria-controls="explore-tabpanel-1"
                />
            </Tabs>

            {/* Painel de assuntos do momento */}
            <Box
                role="tabpanel"
                id="explore-tabpanel-0"
                aria-labelledby="explore-tab-0"
                hidden={activeTab !== EXPLORE_TABS.FOR_YOU}
                tabIndex={activeTab === EXPLORE_TABS.FOR_YOU ? 0 : -1}
                sx={{
                    "&:focus-visible": {
                        outline: "2px solid",
                        outlineColor: "primary.main",
                        outlineOffset: -2,
                    },
                }}
            >
                <ExploreTrends />
            </Box>

            {/* Painel de pesquisa de pessoas */}
            <Box
                role="tabpanel"
                id="explore-tabpanel-1"
                aria-labelledby="explore-tab-1"
                hidden={activeTab !== EXPLORE_TABS.PEOPLE}
                tabIndex={activeTab === EXPLORE_TABS.PEOPLE ? 0 : -1}
                sx={{
                    "&:focus-visible": {
                        outline: "2px solid",
                        outlineColor: "primary.main",
                        outlineOffset: -2,
                    },
                }}
            >
                {hasVisitedPeople && <ExplorePeople />}
            </Box>
        </Box>
    );
};
