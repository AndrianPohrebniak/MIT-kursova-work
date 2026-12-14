"use client";

import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CastList } from "@/components/details/CastList";
import { CommentList } from "@/components/details/CommentList";
import { ShowInfo } from "@/components/details/ShowInfo";
import { useShowDetails } from "@/hooks/useShowDetails";

type Props = { apiKey: string; tvmazeId: number; onClose: () => void };

export function ShowDialog({ apiKey, tvmazeId, onClose }: Props) {
  const { show, error } = useShowDetails(apiKey, tvmazeId);

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ pr: 7 }}>{show?.title ?? "Серіал"}</DialogTitle>
      <IconButton
        aria-label="Закрити"
        onClick={onClose}
        sx={{ position: "absolute", right: 12, top: 12 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        {error && <Alert severity="error">{error}</Alert>}
        {!show && !error && <CircularProgress />}
        {show && (
          <Stack spacing={3}>
            <ShowInfo show={show} />
            <Typography variant="h6" component="h3">
              Актори
            </Typography>
            <CastList cast={show.cast} />
            <Typography variant="h6" component="h3">
              Коментарі
            </Typography>
            <CommentList apiKey={apiKey} tvmazeId={tvmazeId} />
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
}
