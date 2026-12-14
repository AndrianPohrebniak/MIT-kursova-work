import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { NoteForm } from "@/components/notes/NoteForm";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Note } from "@/types/note";

type Props = {
  note: Note;
  onUpdate: (id: number, text: string) => Promise<boolean>;
  onRemove: (id: number) => void;
};

export function NoteItem({ note, onUpdate, onRemove }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  if (isEditing) {
    return (
      <NoteForm
        initialText={note.text}
        autoFocus
        submitLabel="Зберегти"
        onCancel={() => setIsEditing(false)}
        onSubmit={async (text) => {
          const isSaved = await onUpdate(note.id, text);
          if (isSaved) setIsEditing(false);
          return isSaved;
        }}
      />
    );
  }

  return (
    <Paper variant="outlined" sx={{ p: 1.5 }}>
      <Stack direction="row" spacing={1}>
        <Typography sx={{ flexGrow: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
          {note.text}
        </Typography>
        <IconButton size="small" aria-label="Редагувати" onClick={() => setIsEditing(true)}>
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" aria-label="Видалити" onClick={() => setIsConfirming(true)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Stack>
      <ConfirmDialog
        open={isConfirming}
        title="Видалити нотатку?"
        onCancel={() => setIsConfirming(false)}
        onConfirm={() => onRemove(note.id)}
      />
    </Paper>
  );
}
