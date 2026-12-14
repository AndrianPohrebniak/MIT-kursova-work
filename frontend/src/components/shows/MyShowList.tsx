import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { useState } from "react";
import { ListToolbar } from "@/components/shows/ListToolbar";
import { MyShowCard } from "@/components/shows/MyShowCard";
import { TagsDialog } from "@/components/tags/TagsDialog";
import { DEFAULT_FILTERS } from "@/constants/filters";
import { SHOW_GRID_SX } from "@/constants/layout";
import { useFilteredShows } from "@/hooks/useFilteredShows";
import type { Tags } from "@/hooks/useTags";
import type { MyShow, MyShowChanges } from "@/types/myShow";

type Props = {
  apiKey: string;
  shows?: MyShow[];
  tags: Tags;
  onUpdate: (id: number, changes: MyShowChanges) => void;
  onRemove: (id: number) => void;
  onOpen: (tvmazeId: number) => void;
};

export function MyShowList({ apiKey, shows, tags, onUpdate, onRemove, onOpen }: Props) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  // A deleted tag must not stay selected.
  if (filters.tagId && !tags.list.some((tag) => tag.id === filters.tagId)) {
    setFilters({ ...filters, tagId: "" });
  }
  const { visible, error } = useFilteredShows(apiKey, filters, shows);
  const [isTagsOpen, setIsTagsOpen] = useState(false);

  if (!shows || !visible) {
    return error ? <Alert severity="error">{error}</Alert> : <CircularProgress />;
  }
  if (shows.length === 0) {
    return <Alert severity="info">Список порожній. Знайди серіал і натисни «Додати».</Alert>;
  }

  return (
    <>
      <ListToolbar
        filters={filters}
        tags={tags.list}
        onChange={setFilters}
        onManageTags={() => setIsTagsOpen(true)}
      />
      {error && <Alert severity="error">{error}</Alert>}
      {visible.length === 0 && <Alert severity="info">Нічого не знайдено за фільтром.</Alert>}
      <Box sx={SHOW_GRID_SX}>
        {visible.map((show) => (
          <MyShowCard
            key={show.id}
            apiKey={apiKey}
            show={show}
            tags={tags}
            onUpdate={onUpdate}
            onRemove={onRemove}
            onOpen={onOpen}
          />
        ))}
      </Box>
      {isTagsOpen && <TagsDialog tags={tags} onClose={() => setIsTagsOpen(false)} />}
    </>
  );
}
