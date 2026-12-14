"use client";

import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import { KeyForm } from "@/components/auth/KeyForm";
import { Header } from "@/components/layout/Header";
import { Dashboard } from "@/components/shows/Dashboard";
import { setApiKey } from "@/hooks/useApiKey";
import { useCurrentUser } from "@/hooks/useCurrentUser";

export function Login() {
  const { apiKey, user, setUser, error, isLoading } = useCurrentUser();

  if (!apiKey) return <KeyForm error={error} />;

  return (
    <>
      <Header name={user?.name} onLogout={() => setApiKey("")} />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {isLoading && <CircularProgress />}
        {error && <Alert severity="error">{error}</Alert>}
        {/* A new key remounts the dashboard, so no data leaks between users. */}
        {user && <Dashboard key={apiKey} apiKey={apiKey} user={user} onUserChange={setUser} />}
      </Container>
    </>
  );
}
