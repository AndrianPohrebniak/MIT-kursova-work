"use client";

import LiveTvIcon from "@mui/icons-material/LiveTv";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { setApiKey } from "@/hooks/useApiKey";

export function KeyForm({ error }: { error?: string }) {
  const save = (formData: FormData) => {
    setApiKey(String(formData.get("apiKey") ?? "").trim());
  };

  return (
    <Stack sx={{ minHeight: "100vh", justifyContent: "center", alignItems: "center", p: 2 }}>
      <Paper sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Stack component="form" action={save} spacing={2}>
          <LiveTvIcon color="primary" sx={{ fontSize: 48, alignSelf: "center" }} />
          <Typography variant="h5" component="h1" sx={{ textAlign: "center", fontWeight: 700 }}>
            Series Tracker
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField name="apiKey" type="password" label="API key" required autoFocus />
          <Button type="submit" variant="contained" size="large">
            Увійти
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}
