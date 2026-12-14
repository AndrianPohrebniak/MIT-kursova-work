"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#a78bfa" },
    background: { default: "#0b0b12", paper: "#15151f" },
  },
  shape: { borderRadius: 12 },
  typography: { button: { textTransform: "none", fontWeight: 600 } },
});
