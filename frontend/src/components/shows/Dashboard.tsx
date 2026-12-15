"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState } from "react";
import { AboutPage } from "@/components/about/AboutPage";
import { ShowDialog } from "@/components/details/ShowDialog";
import { ProfilePage } from "@/components/profile/ProfilePage";
import { MyShowList } from "@/components/shows/MyShowList";
import { ShowSearch } from "@/components/shows/ShowSearch";
import { useMyShows } from "@/hooks/useMyShows";
import { useTags } from "@/hooks/useTags";
import type { Me } from "@/types/user";

type Props = { apiKey: string; user: Me; onUserChange: (user: Me) => void };

export function Dashboard({ apiKey, user, onUserChange }: Props) {
  const [tab, setTab] = useState<"search" | "mine" | "profile" | "about">("search");
  const { shows, error, add, update, remove, reload, replace } = useMyShows(apiKey);
  const tags = useTags(apiKey, { reload, replace });
  const [openedId, setOpenedId] = useState<number>();
  const addedIds = new Set(shows?.map((show) => show.tvmazeId));

  return (
    <>
      <Tabs value={tab} onChange={(_event, value) => setTab(value)} sx={{ mb: 3 }}>
        <Tab value="search" label="Пошук" />
        <Tab value="mine" label={shows ? `Мої серіали (${shows.length})` : "Мої серіали"} />
        <Tab value="profile" label="Профіль" />
        <Tab value="about" label="Про автора" />
      </Tabs>
      {(error || tags.error) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || tags.error}
        </Alert>
      )}
      {/* Mounted on demand, so statistics are always fresh. */}
      {tab === "profile" && (
        <ProfilePage apiKey={apiKey} user={user} onUserChange={onUserChange} />
      )}
      {tab === "about" && <AboutPage apiKey={apiKey} />}
      {/* Both stay mounted, so search results survive a tab switch. */}
      <Box hidden={tab !== "search"}>
        <ShowSearch apiKey={apiKey} addedIds={addedIds} onAdd={add} onOpen={setOpenedId} />
      </Box>
      <Box hidden={tab !== "mine"}>
        <MyShowList
          apiKey={apiKey}
          shows={shows}
          tags={tags}
          onUpdate={update}
          onRemove={remove}
          onOpen={setOpenedId}
        />
      </Box>
      {openedId && (
        <ShowDialog apiKey={apiKey} tvmazeId={openedId} onClose={() => setOpenedId(undefined)} />
      )}
    </>
  );
}
