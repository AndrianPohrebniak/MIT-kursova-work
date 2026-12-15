"use client";

import GitHubIcon from "@mui/icons-material/GitHub";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useAbout } from "@/hooks/useAbout";

export function AboutPage({ apiKey }: { apiKey: string }) {
  const { about, error } = useAbout(apiKey);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!about) return <CircularProgress />;

  const { author, project } = about;
  const facts = [
    ["Група", author.group],
    ["Спеціальність", author.specialty],
    ["Університет", author.university],
    ["Місто", author.city],
    ["Рік", author.year],
  ];

  return (
    <Box sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { md: "1fr 1fr" } }}>
      <Paper sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Avatar sx={{ width: 64, height: 64, bgcolor: "primary.main", fontSize: 28 }}>
              {author.fullName.slice(0, 1)}
            </Avatar>
            <Box>
              <Typography variant="overline" color="text.secondary">
                Автор
              </Typography>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                {author.fullName}
              </Typography>
            </Box>
          </Stack>
          {facts.map(([label, value]) => (
            <Typography key={label} variant="body2">
              <Box component="span" sx={{ color: "text.secondary" }}>
                {label}:{" "}
              </Box>
              {value}
            </Typography>
          ))}
        </Stack>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
          <Box>
            <Typography variant="overline" color="text.secondary">
              Проєкт
            </Typography>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
              {project.name}
            </Typography>
          </Box>
          <Typography>{project.description}</Typography>
          <Typography variant="body2" color="text.secondary">
            {project.course}
          </Typography>
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
            {project.stack.map((item) => (
              <Chip key={item} label={item} color="primary" variant="outlined" />
            ))}
          </Stack>
          <Typography variant="body2">
            <Box component="span" sx={{ color: "text.secondary" }}>
              Зовнішні API:{" "}
            </Box>
            {project.externalApis.join(", ")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Версія {project.version}, коміт {project.commit}
          </Typography>
          <Button
            href={project.repository}
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            startIcon={<GitHubIcon />}
          >
            Репозиторій
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
