import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { TagRow } from "@/components/tags/TagRow";
import type { Tags } from "@/hooks/useTags";

export function TagsDialog({ tags, onClose }: { tags: Tags; onClose: () => void }) {
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Мої теги</DialogTitle>
      <DialogContent>
        <Stack spacing={1.5} sx={{ pt: 1 }}>
          {tags.list.length === 0 && (
            <Typography color="text.secondary">Тегів ще немає. Додай їх у картці серіалу.</Typography>
          )}
          {tags.list.map((tag) => (
            <TagRow key={`${tag.id}-${tag.name}`} tag={tag} tags={tags} />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Закрити</Button>
      </DialogActions>
    </Dialog>
  );
}
