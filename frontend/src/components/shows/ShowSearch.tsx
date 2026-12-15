"use client";

import SearchIcon from "@mui/icons-material/Search";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useActionState } from "react";
import { usePopularShows } from "@/hooks/usePopularShows";
import { ShowCard } from "@/components/shows/ShowCard";
import { MAX_QUERY_LENGTH } from "@/constants/api";
import { ERRORS } from "@/constants/error";
import { SHOW_GRID_SX } from "@/constants/layout";
import { searchShows } from "@/lib/api/shows/search";
import type { Show } from "@/types/show";

type State = { shows?: Show[]; error?: string };
type Props = {
  apiKey: string;
  addedIds: Set<number>;
  onAdd: (tvmazeId: number) => Promise<void>;
  onOpen: (tvmazeId: number) => void;
};

export function ShowSearch({ apiKey, addedIds, onAdd, onOpen }: Props) {
  const [state, search, isPending] = useActionState(
    async (_previous: State, formData: FormData): Promise<State> => {
      const query = String(formData.get("query") ?? "").trim();
      if (!query) return {};

      try {
        return { shows: await searchShows(apiKey, query) };
      } catch {
        return { error: ERRORS.SEARCH_FAILED };
      }
    },
    {},
  );

  const popular = usePopularShows(apiKey);
  const isSearched = state.shows !== undefined;
  const shows = state.shows ?? popular.shows;

  return (
    <Stack spacing={2}>
      <Stack component="form" action={search} direction="row" spacing={1}>
        <TextField
          name="query"
          type="search"
          label="Назва серіалу"
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: MAX_QUERY_LENGTH } }}
        />
        <Button type="submit" variant="contained" startIcon={<SearchIcon />} disabled={isPending}>
          Знайти
        </Button>
      </Stack>

      {isPending && <LinearProgress />}
      {state.error && <Alert severity="error">{state.error}</Alert>}
      {!isSearched && popular.error && <Alert severity="warning">{popular.error}</Alert>}
      {!isSearched && !popular.shows && !popular.error && <LinearProgress />}
      {!isSearched && popular.shows && <Typography variant="h6">Популярні серіали</Typography>}
      {state.shows?.length === 0 && <Alert severity="info">Нічого не знайдено.</Alert>}

      <Box sx={SHOW_GRID_SX}>
        {shows?.map((show) => (
          <ShowCard
            key={show.tvmazeId}
            show={show}
            isAdded={addedIds.has(show.tvmazeId)}
            onAdd={onAdd}
            onOpen={onOpen}
          />
        ))}
      </Box>

      <Typography variant="caption" color="text.secondary">
        Дані:{" "}
        <Link href="https://www.tvmaze.com" target="_blank" rel="noreferrer">
          TVMaze
        </Link>
      </Typography>
    </Stack>
  );
}
