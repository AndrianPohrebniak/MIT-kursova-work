import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import NotesIcon from "@mui/icons-material/NotesOutlined";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import MenuItem from "@mui/material/MenuItem";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { NotesDialog } from "@/components/notes/NotesDialog";
import { TagPicker } from "@/components/tags/TagPicker";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Poster } from "@/components/ui/Poster";
import { STATUS_LABELS } from "@/constants/statuses";
import type { Tags } from "@/hooks/useTags";
import type { MyShow, MyShowChanges, ShowStatus } from "@/types/myShow";

type Props = {
  apiKey: string;
  show: MyShow;
  tags: Tags;
  onUpdate: (id: number, changes: MyShowChanges) => void;
  onRemove: (id: number) => void;
  onOpen: (tvmazeId: number) => void;
};

export function MyShowCard({ apiKey, show, tags, onUpdate, onRemove, onOpen }: Props) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <CardActionArea aria-label={`Деталі: ${show.title}`} onClick={() => onOpen(show.tvmazeId)}>
        <Poster src={show.image} title={show.title} />
      </CardActionArea>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={1.5}>
          <Typography component="h2" sx={{ fontWeight: 600 }}>
            {show.title}
          </Typography>
          <TextField
            select
            size="small"
            label="Статус"
            value={show.status}
            onChange={(event) => onUpdate(show.id, { status: event.target.value as ShowStatus })}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </TextField>
          <Rating
            name={`rating-${show.id}`}
            aria-label="Оцінка"
            max={10}
            size="small"
            value={show.rating}
            onChange={(_event, rating) => onUpdate(show.id, { rating })}
          />
          <TagPicker show={show} tags={tags} />
        </Stack>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between" }}>
        <Button startIcon={<NotesIcon />} onClick={() => setIsNotesOpen(true)}>
          Нотатки
        </Button>
        <Button color="error" startIcon={<DeleteIcon />} onClick={() => setIsConfirming(true)}>
          Видалити
        </Button>
      </CardActions>
      {/* Mounted only when open, so notes are loaded on demand. */}
      {isNotesOpen && (
        <NotesDialog apiKey={apiKey} show={show} onClose={() => setIsNotesOpen(false)} />
      )}
      <ConfirmDialog
        open={isConfirming}
        title={`Видалити «${show.title}»?`}
        onCancel={() => setIsConfirming(false)}
        onConfirm={() => onRemove(show.id)}
      />
    </Card>
  );
}
