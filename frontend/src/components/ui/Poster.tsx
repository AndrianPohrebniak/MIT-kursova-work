import LiveTvIcon from "@mui/icons-material/LiveTv";
import Box from "@mui/material/Box";
import CardMedia from "@mui/material/CardMedia";

export function Poster({ src, title }: { src: string | null; title: string }) {
  const ratio = { aspectRatio: "2 / 3", width: "100%" };

  if (src) return <CardMedia component="img" image={src} alt={title} sx={ratio} />;

  return (
    <Box sx={{ ...ratio, display: "grid", placeItems: "center", bgcolor: "action.hover" }}>
      <LiveTvIcon fontSize="large" color="disabled" />
    </Box>
  );
}
