import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import StarIcon from "@mui/icons-material/Star";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Poster } from "@/components/ui/Poster";
import type { ShowDetails } from "@/types/showDetails";

export function ShowInfo({ show }: { show: ShowDetails }) {
  const facts = [
    ["Прем'єра", show.premiered],
    ["Завершення", show.ended],
    ["Статус", show.status],
    ["Канал", show.channel],
    ["Мова", show.language],
    ["Тривалість серії", show.runtime && `${show.runtime} хв`],
  ].filter(([, value]) => value);

  return (
    <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { sm: "220px 1fr" } }}>
      <Box sx={{ maxWidth: 220 }}>
        <Poster src={show.image} title={show.title} />
      </Box>
      <Stack spacing={1.5} sx={{ alignItems: "flex-start" }}>
        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
          {show.imdbRating && (
            <Chip icon={<StarIcon />} color="warning" label={`IMDb ${show.imdbRating}`} />
          )}
          {show.tvmazeRating && (
            <Chip icon={<StarIcon />} color="primary" label={`TVMaze ${show.tvmazeRating}`} />
          )}
          {show.genres.map((genre) => (
            <Chip key={genre} variant="outlined" label={genre} />
          ))}
        </Stack>
        {facts.map(([label, value]) => (
          <Typography key={label} variant="body2">
            <Box component="span" sx={{ color: "text.secondary" }}>
              {label}:{" "}
            </Box>
            {value}
          </Typography>
        ))}
        <Typography sx={{ whiteSpace: "pre-wrap" }}>{show.summary || "Опису немає."}</Typography>
        <Stack direction="row" spacing={1}>
          {show.imdbId && (
            <Button
              href={`https://www.imdb.com/title/${encodeURIComponent(show.imdbId)}/`}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
            >
              IMDb
            </Button>
          )}
          {show.officialSite?.startsWith("https://") && (
            <Button
              href={show.officialSite}
              target="_blank"
              rel="noreferrer"
              endIcon={<OpenInNewIcon />}
            >
              Офіційний сайт
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
