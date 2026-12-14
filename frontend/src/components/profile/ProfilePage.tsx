import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { StatsPanel } from "@/components/profile/StatsPanel";
import type { Me } from "@/types/user";

type Props = { apiKey: string; user: Me; onUserChange: (user: Me) => void };

export function ProfilePage({ apiKey, user, onUserChange }: Props) {
  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Avatar sx={{ width: 64, height: 64, bgcolor: "primary.main", fontSize: 28 }}>
          {user.name.slice(0, 1).toUpperCase()}
        </Avatar>
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            {user.name}
          </Typography>
          <Typography color="text.secondary">
            {[user.email, user.city].filter(Boolean).join(" · ") || "Заповни свій профіль"}
          </Typography>
        </Box>
      </Stack>
      <Box
        sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { md: "1fr 1fr" } }}
      >
        <ProfileForm apiKey={apiKey} user={user} onUserChange={onUserChange} />
        <StatsPanel apiKey={apiKey} />
      </Box>
    </Stack>
  );
}
