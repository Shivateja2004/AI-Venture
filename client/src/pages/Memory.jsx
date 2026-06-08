import { Search } from "lucide-react";
import { useState } from "react";
import { useMutation, useQuery } from "react-query";
import { Button, Field, Input, Panel } from "../components/ui.jsx";
import { api } from "../services/api.js";

export function Memory() {
  const [projectId, setProjectId] = useState("");
  const [query, setQuery] = useState("What was my previous fintech startup idea?");
  const { data: projects = [] } = useQuery("projects", api.projects);
  const mutation = useMutation(() => api.memory(projectId, query));

  return (
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-black text-ink">RAG Memory</h2>
      <p className="mt-1 text-sm text-black/60">Search generated reports and historical project context with semantic-memory style retrieval.</p>
      <Panel className="mt-6">
        <form
          className="grid gap-4 md:grid-cols-[260px_1fr_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            mutation.mutate();
          }}
        >
          <Field label="Project">
            <select required className="h-11 rounded-md border border-line bg-white px-3 text-sm" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
              <option value="">Select project</option>
              {projects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.startupName}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Question">
            <Input value={query} onChange={(event) => setQuery(event.target.value)} />
          </Field>
          <div className="flex items-end">
            <Button loading={mutation.isLoading} disabled={!projectId}>
              <Search className="h-4 w-4" />
              Search
            </Button>
          </div>
        </form>
      </Panel>
      <div className="mt-5 grid gap-3">
        {(mutation.data?.results || []).map((result, index) => (
          <Panel key={index}>
            <p className="text-sm font-black">{result.title || result.agentKey || "Memory result"}</p>
            <p className="mt-2 text-sm leading-6 text-black/65">{result.excerpt || result.snippet || result.markdown || result.content}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
