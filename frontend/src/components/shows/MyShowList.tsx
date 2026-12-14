import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { MyShowCard } from "@/components/shows/MyShowCard";
import { SHOW_GRID_SX } from "@/constants/layout";
import type { MyShow, MyShowChanges } from "@/types/api";

type Props = {
  apiKey: string;
  shows?: MyShow[];
  onUpdate: (id: number, changes: MyShowChanges) => void;
  onRemove: (id: number) => void;
};

export function MyShowList({ apiKey, shows, onUpdate, onRemove }: Props) {
  if (!shows) return <CircularProgress />;
  if (shows.length === 0) {
    return <Alert severity="info">Список порожній. Знайди серіал і натисни «Додати».</Alert>;
  }

  return (
    <Box sx={SHOW_GRID_SX}>
      {shows.map((show) => (
        <MyShowCard
          key={show.id}
          apiKey={apiKey}
          show={show}
          onUpdate={onUpdate}
          onRemove={onRemove}
        />
      ))}
    </Box>
  );
}
