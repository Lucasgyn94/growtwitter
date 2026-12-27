import type { SyntheticEvent } from "react";

import { Tab, Tabs } from "@mui/material";

interface ProfileTabsProps {
    activeTab: number;
    onChange: (event: SyntheticEvent, newValue: number) => void;
}

const PROFILE_TABS = ["Tweets", "Respostas", "Mídia", "Curtidas"] as const;

export function ProfileTabs({ activeTab, onChange }: ProfileTabsProps) {
    return (
        <Tabs
            value={activeTab}
            onChange={onChange}
            variant="fullWidth"
            aria-label="Conteúdos do perfil"
            sx={{
                borderBottom: 1,
                borderColor: "divider",
                minHeight: 52,

                "& .MuiTab-root": {
                    minWidth: 0,
                    minHeight: 52,
                    flex: 1,

                    px: {
                        xs: 0.5,
                        sm: 2,
                    },

                    fontSize: {
                        xs: "0.8125rem",
                        sm: "0.9375rem",
                    },

                    textTransform: "none",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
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
            {PROFILE_TABS.map((label, index) => (
                <Tab
                    key={label}
                    label={label}
                    id={`profile-tab-${index}`}
                    aria-controls={`profile-tabpanel-${index}`}
                />
            ))}
        </Tabs>
    );
}
