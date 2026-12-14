import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { type FormEvent, useState } from "react";
import { MAX_NOTE_LENGTH } from "@/constants/api";

type Props = {
  initialText?: string;
  autoFocus?: boolean;
  submitLabel: string;
  label?: string;
  onSubmit: (text: string) => Promise<boolean>;
  onCancel?: () => void;
};

export function NoteForm({ initialText = "", autoFocus, submitLabel, label = "Нотатка", onSubmit, onCancel }: Props) {
  const [text, setText] = useState(initialText);
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    if (await onSubmit(text.trim())) setText("");
    setIsSaving(false);
  };

  return (
    <Stack component="form" onSubmit={submit} spacing={1}>
      <TextField
        label={label}
        multiline
        minRows={2}
        fullWidth
        autoFocus={autoFocus}
        // Put the cursor after the existing text.
        onFocus={(event) => event.target.setSelectionRange(text.length, text.length)}
        value={text}
        onChange={(event) => setText(event.target.value)}
        slotProps={{ htmlInput: { maxLength: MAX_NOTE_LENGTH } }}
      />
      <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
        {onCancel && <Button onClick={onCancel}>Скасувати</Button>}
        <Button type="submit" variant="contained" disabled={!text.trim() || isSaving}>
          {submitLabel}
        </Button>
      </Stack>
    </Stack>
  );
}
