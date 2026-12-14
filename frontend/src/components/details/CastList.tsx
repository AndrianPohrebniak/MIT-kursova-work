import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { CastMember } from "@/types/showDetails";

export function CastList({ cast }: { cast: CastMember[] }) {
  if (cast.length === 0) return <Typography color="text.secondary">Немає даних.</Typography>;

  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
      {cast.map((member) => (
        <Stack
          key={`${member.id}-${member.character}`}
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center" }}
        >
          <Avatar src={member.image ?? undefined} alt={member.name} sx={{ width: 56, height: 56 }} />
          <Box>
            <Typography sx={{ fontWeight: 600 }}>{member.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {member.character}
            </Typography>
          </Box>
        </Stack>
      ))}
    </Box>
  );
}
