import LiveTvIcon from "@mui/icons-material/LiveTv";
import LogoutIcon from "@mui/icons-material/Logout";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

export function Header({ name, onLogout }: { name?: string; onLogout: () => void }) {
  return (
    <AppBar position="sticky" color="default" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1.5 }}>
          <LiveTvIcon color="primary" />
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Series Tracker
          </Typography>
          {name && <Typography color="text.secondary">{name}</Typography>}
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={onLogout}>
            Вийти
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
