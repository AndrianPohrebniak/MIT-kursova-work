"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState } from "react";
import { MyShowList } from "@/components/shows/MyShowList";
import { ShowSearch } from "@/components/shows/ShowSearch";
import { useMyShows } from "@/hooks/useMyShows";
import { useTags } from "@/hooks/useTags";

export function Dashboard({ apiKey }: { apiKey: string }) {
  const [tab, setTab] = useState<"search" | "mine">("search");
  const { shows, error, add, update, remove, reload, replace } = useMyShows(apiKey);
  const tags = useTags(apiKey, { reload, replace });
  const addedIds = new Set(shows?.map((show) => show.tvmazeId));

  return (
    <>
      <Tabs value={tab} onChange={(_event, value) => setTab(value)} sx={{ mb: 3 }}>
        <Tab value="search" label="Пошук" />
        <Tab value="mine" label={shows ? `Мої серіали (${shows.length})` : "Мої серіали"} />
      </Tabs>
      {(error || tags.error) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || tags.error}
        </Alert>
      )}
      {/* Both stay mounted, so search results survive a tab switch. */}
      <Box hidden={tab !== "search"}>
        <ShowSearch apiKey={apiKey} addedIds={addedIds} onAdd={add} />
      </Box>
      <Box hidden={tab !== "mine"}>
        <MyShowList
          apiKey={apiKey}
          shows={shows}
          tags={tags}
          onUpdate={update}
          onRemove={remove}
        />
      </Box>
    </>
  );
}
