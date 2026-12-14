import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { type FormEvent, useState } from "react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { MAX_TAG_LENGTH } from "@/constants/api";
import type { Tags } from "@/hooks/useTags";
import type { TagWithCount } from "@/types/api";

export function TagRow({ tag, tags }: { tag: TagWithCount; tags: Tags }) {
  const [name, setName] = useState(tag.name);
  const [isConfirming, setIsConfirming] = useState(false);
  const canSave = name.trim() !== "" && name.trim() !== tag.name;

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (canSave) tags.rename(tag.id, name.trim());
  };

  return (
    <Stack component="form" onSubmit={save} direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <TextField
        size="small"
        fullWidth
        value={name}
        onChange={(event) => setName(event.target.value)}
        slotProps={{ htmlInput: { maxLength: MAX_TAG_LENGTH, "aria-label": "Назва тегу" } }}
      />
      <Typography color="text.secondary">{tag.showCount}</Typography>
      <IconButton type="submit" aria-label="Зберегти назву" disabled={!canSave}>
        <CheckIcon />
      </IconButton>
      <IconButton aria-label="Видалити тег" onClick={() => setIsConfirming(true)}>
        <DeleteIcon />
      </IconButton>
      <ConfirmDialog
        open={isConfirming}
        title={`Видалити тег «${tag.name}»?`}
        onCancel={() => setIsConfirming(false)}
        onConfirm={() => tags.remove(tag.id)}
      />
    </Stack>
  );
}
