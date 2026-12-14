import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Poster } from "@/components/ui/Poster";
import type { Show } from "@/types/show";
import { formatShowMeta } from "@/utils/formatShowMeta";

type Props = { show: Show; isAdded: boolean; onAdd: (tvmazeId: number) => Promise<void> };

export function ShowCard({ show, isAdded, onAdd }: Props) {
  const [isAdding, setIsAdding] = useState(false);

  const add = async () => {
    setIsAdding(true);
    await onAdd(show.tvmazeId);
    setIsAdding(false);
  };

  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <Poster src={show.image} title={show.title} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography component="h2" sx={{ fontWeight: 600 }}>
          {show.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {formatShowMeta(show)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          fullWidth
          variant={isAdded ? "text" : "contained"}
          startIcon={isAdded ? <CheckIcon /> : <AddIcon />}
          disabled={isAdded || isAdding}
          onClick={add}
        >
          {isAdded ? "У списку" : "Додати"}
        </Button>
      </CardActions>
    </Card>
  );
}
