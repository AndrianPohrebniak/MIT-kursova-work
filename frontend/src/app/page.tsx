import { Login } from "@/components/auth/Login";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Series Tracker</h1>
      <Login />
    </main>
  );
}
