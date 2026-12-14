import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Poster } from "@/components/ui/Poster";
import type { Show } from "@/types/show";
import { formatShowMeta } from "@/utils/formatShowMeta";

type Props = {
  show: Show;
  isAdded: boolean;
  onAdd: (tvmazeId: number) => Promise<void>;
  onOpen: (tvmazeId: number) => void;
};

export function ShowCard({ show, isAdded, onAdd, onOpen }: Props) {
  const [isAdding, setIsAdding] = useState(false);

  const add = async () => {
    setIsAdding(true);
    await onAdd(show.tvmazeId);
    setIsAdding(false);
  };

  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <CardActionArea aria-label={`Деталі: ${show.title}`} onClick={() => onOpen(show.tvmazeId)}>
        <Poster src={show.image} title={show.title} />
      </CardActionArea>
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
