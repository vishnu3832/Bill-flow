import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [session, setSession] = useState(null);

  return session
    ? <Dashboard session={session} onLogout={() => setSession(null)} />
    : <Login onLogin={setSession} />;
}
