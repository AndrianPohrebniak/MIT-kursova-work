import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { type FormEvent, useState } from "react";
import { ERRORS } from "@/constants/error";
import { PROFILE_FIELDS } from "@/constants/profile";
import { ApiError } from "@/lib/api/client";
import { updateMe } from "@/lib/api/me/update";
import type { Me } from "@/types/user";

type Props = { apiKey: string; user: Me; onUserChange: (user: Me) => void };
type Status = { isSaving?: boolean; isSaved?: boolean; error?: string };

export function ProfileForm({ apiKey, user, onUserChange }: Props) {
  const [values, setValues] = useState(user);
  const [status, setStatus] = useState<Status>({});

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setStatus({ isSaving: true });
    try {
      const saved = await updateMe(apiKey, values);
      setValues(saved);
      onUserChange(saved);
      setStatus({ isSaved: true });
    } catch (cause) {
      const detail = cause instanceof ApiError ? cause.detail : undefined;
      setStatus({ error: detail ? `${ERRORS.PROFILE_FAILED}: ${detail}` : ERRORS.PROFILE_FAILED });
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stack component="form" onSubmit={save} spacing={2}>
        {PROFILE_FIELDS.map((field) => (
          <TextField
            key={field.name}
            type={field.type}
            label={field.label}
            multiline={field.name === "about"}
            minRows={field.name === "about" ? 3 : undefined}
            value={values[field.name]}
            onChange={(event) => {
              setValues({ ...values, [field.name]: event.target.value });
              setStatus({});
            }}
            slotProps={{ htmlInput: { maxLength: field.maxLength } }}
          />
        ))}
        {status.error && <Alert severity="error">{status.error}</Alert>}
        {status.isSaved && <Alert severity="success">Профіль збережено.</Alert>}
        <Button type="submit" variant="contained" disabled={status.isSaving}>
          Зберегти
        </Button>
      </Stack>
    </Paper>
  );
}
