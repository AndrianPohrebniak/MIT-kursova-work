import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import MenuItem from "@mui/material/MenuItem";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Poster } from "@/components/ui/Poster";
import { STATUS_LABELS } from "@/constants/statuses";
import type { MyShow, MyShowChanges, ShowStatus } from "@/types/api";

type Props = {
  show: MyShow;
  onUpdate: (id: number, changes: MyShowChanges) => void;
  onRemove: (id: number) => void;
};

export function MyShowCard({ show, onUpdate, onRemove }: Props) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <Poster src={show.image} title={show.title} />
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
        </Stack>
      </CardContent>
      <CardActions>
        <Button color="error" startIcon={<DeleteIcon />} onClick={() => setIsConfirming(true)}>
          Видалити
        </Button>
      </CardActions>
      <ConfirmDialog
        open={isConfirming}
        title={`Видалити «${show.title}»?`}
        onCancel={() => setIsConfirming(false)}
        onConfirm={() => onRemove(show.id)}
      />
    </Card>
  );
}
