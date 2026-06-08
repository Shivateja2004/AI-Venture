import { CalendarClock, Gauge, Plus } from "lucide-react";
import { useQuery } from "react-query";
import { api } from "../services/api.js";
import { Badge, Button, EmptyState, Panel } from "../components/ui.jsx";

export function Dashboard({ openProject, setView }) {
  const { data = [], isLoading } = useQuery("projects", api.projects);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-black text-ink">Projects</h2>
          <p className="mt-1 text-sm text-black/60">Created blueprints, current workflow state, and startup readiness.</p>
        </div>
        <Button onClick={() => setView("new")}>
          <Plus className="h-4 w-4" />
          New project
        </Button>
      </div>
      {isLoading ? <Panel>Loading projects...</Panel> : null}
      {!isLoading && !data.length ? <EmptyState title="No startup blueprints yet" text="Create your first venture project to start the agent workflow." /> : null}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((project) => (
          <button key={project._id} onClick={() => openProject(project._id)} className="rounded-lg border border-line bg-white p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-ink">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-ink">{project.startupName}</h3>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-black/60">{project.idea}</p>
              </div>
              <Badge tone={project.status}>{project.status?.replaceAll("_", " ")}</Badge>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-4 text-sm text-black/60">
              <span className="inline-flex items-center gap-2">
                <Gauge className="h-4 w-4" />
                {project.score?.overall || 0}/100
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarClock className="h-4 w-4" />
                {new Date(project.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
