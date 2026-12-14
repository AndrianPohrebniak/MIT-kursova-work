"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { NoteForm } from "@/components/notes/NoteForm";
import { NoteItem } from "@/components/notes/NoteItem";
import { useNotes } from "@/hooks/useNotes";
import type { MyShow } from "@/types/myShow";

type Props = { apiKey: string; show: MyShow; onClose: () => void };

export function NotesDialog({ apiKey, show, onClose }: Props) {
  const { notes, error, add, update, remove } = useNotes(apiKey, show.id);

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Нотатки: {show.title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <NoteForm submitLabel="Додати" onSubmit={add} />
          {!notes && !error && <CircularProgress />}
          {notes?.length === 0 && <Typography color="text.secondary">Нотаток ще немає.</Typography>}
          {notes?.map((note) => (
            <NoteItem key={note.id} note={note} onUpdate={update} onRemove={remove} />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Закрити</Button>
      </DialogActions>
    </Dialog>
  );
}
