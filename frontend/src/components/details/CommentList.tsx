import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { NoteForm } from "@/components/notes/NoteForm";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useComments } from "@/hooks/useComments";
import { formatDate } from "@/utils/formatDate";

export function CommentList({ apiKey, tvmazeId }: { apiKey: string; tvmazeId: number }) {
  const { comments, error, add, remove } = useComments(apiKey, tvmazeId);
  const [removingId, setRemovingId] = useState<number>();

  return (
    <Stack spacing={1.5}>
      {error && <Alert severity="error">{error}</Alert>}
      <NoteForm label="Коментар" submitLabel="Залишити коментар" onSubmit={add} />
      {!comments && !error && <CircularProgress />}
      {comments?.length === 0 && <Typography color="text.secondary">Ще ніхто не написав.</Typography>}
      {comments?.map((comment) => (
        <Paper key={comment.id} variant="outlined" sx={{ p: 1.5 }}>
          <Stack direction="row" spacing={1}>
            <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
              {comment.author} · {formatDate(comment.createdAt)}
            </Typography>
            {comment.isMine && (
              <IconButton
                size="small"
                aria-label="Видалити коментар"
                onClick={() => setRemovingId(comment.id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            )}
          </Stack>
          <Typography sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {comment.text}
          </Typography>
        </Paper>
      ))}
      <ConfirmDialog
        open={removingId !== undefined}
        title="Видалити коментар?"
        onCancel={() => setRemovingId(undefined)}
        onConfirm={() => {
          if (removingId !== undefined) remove(removingId);
          setRemovingId(undefined);
        }}
      />
    </Stack>
  );
}
