import { MessageSquareText } from "lucide-react";
import { useState } from "react";
import { useMutation, useQuery } from "react-query";
import { Button, Field, Panel, Textarea } from "../components/ui.jsx";
import { api } from "../services/api.js";

export function Boardroom() {
  const [question, setQuestion] = useState("Should I target B2B first?");
  const [projectId, setProjectId] = useState("");
  const { data: projects = [] } = useQuery("projects", api.projects);
  const mutation = useMutation(api.boardroom);

  return (
    <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-black text-ink">Startup Boardroom</h2>
      <p className="mt-1 text-sm text-black/60">CEO, CTO, CFO, CMO, and VC agents debate a founder decision and produce consensus.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[380px_1fr]">
        <Panel>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              mutation.mutate({ projectId: projectId || undefined, question });
            }}
          >
            <Field label="Project context">
              <select className="h-11 rounded-md border border-line bg-white px-3 text-sm" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
                <option value="">General boardroom</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.startupName}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Question">
              <Textarea value={question} onChange={(event) => setQuestion(event.target.value)} />
            </Field>
            <Button loading={mutation.isLoading}>
              <MessageSquareText className="h-4 w-4" />
              Start debate
            </Button>
          </form>
        </Panel>
        <Panel>
          {!mutation.data ? <div className="rounded-lg border border-dashed border-line p-8 text-center text-black/60">Ask the boardroom a strategic question.</div> : null}
          {mutation.data ? (
            <div className="grid gap-4">
              {mutation.data.messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className="rounded-lg border border-line bg-cloud p-4">
                  <p className="text-sm font-black text-ink">{message.role}</p>
                  <p className="mt-2 text-sm leading-6 text-black/65">{message.content}</p>
                </div>
              ))}
              <div className="rounded-lg border border-marine/30 bg-marine/10 p-4">
                <p className="text-sm font-black text-marine">Consensus</p>
                <p className="mt-2 text-sm leading-6 text-black/70">{mutation.data.consensus}</p>
              </div>
            </div>
          ) : null}
        </Panel>
      </div>
    </div>
  );
}
