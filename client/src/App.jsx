import { useState } from "react";
import { Analytics } from "./pages/Analytics.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";
import { Boardroom } from "./pages/Boardroom.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Memory } from "./pages/Memory.jsx";
import { NewProject } from "./pages/NewProject.jsx";
import { ProjectDetail } from "./pages/ProjectDetail.jsx";
import { Layout } from "./components/Layout.jsx";
import { useAuthStore } from "./store/authStore.js";

export default function App() {
  const token = useAuthStore((state) => state.token);
  const [view, setView] = useState("dashboard");
  const [projectId, setProjectId] = useState("");

  if (!token) return <AuthPage />;

  function openProject(id) {
    setProjectId(id);
    setView("project");
  }

  return (
    <Layout view={view} setView={setView}>
      {view === "dashboard" ? <Dashboard openProject={openProject} setView={setView} /> : null}
      {view === "new" ? <NewProject openProject={openProject} /> : null}
      {view === "project" ? <ProjectDetail projectId={projectId} /> : null}
      {view === "boardroom" ? <Boardroom /> : null}
      {view === "memory" ? <Memory /> : null}
      {view === "analytics" ? <Analytics /> : null}
    </Layout>
  );
}
