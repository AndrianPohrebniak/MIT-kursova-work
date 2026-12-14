"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { STATUS_LABELS } from "@/constants/statuses";
import { useStats } from "@/hooks/useStats";
import type { ShowStatus } from "@/types/myShow";

export function StatsPanel({ apiKey }: { apiKey: string }) {
  const { stats, error } = useStats(apiKey);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!stats) return <CircularProgress />;

  const items = [
    { label: "Серіалів", value: stats.shows },
    { label: "Середня оцінка", value: stats.averageRating ?? "—" },
    ...Object.entries(STATUS_LABELS).map(([status, label]) => ({
      label,
      value: stats.byStatus[status as ShowStatus],
    })),
    { label: "Нотаток", value: stats.notes },
    { label: "Тегів", value: stats.tags },
  ];

  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(2, 1fr)" }}>
      {items.map((item) => (
        <Paper key={item.label} sx={{ p: 2 }}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
            {item.value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {item.label}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
