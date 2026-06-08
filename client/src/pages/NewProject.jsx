import { useState } from "react";
import { useMutation, useQueryClient } from "react-query";
import { Button, Field, Input, Panel, Textarea } from "../components/ui.jsx";
import { api } from "../services/api.js";

const initial = {
  startupName: "",
  idea: "",
  industry: "",
  targetUsers: "",
  country: "",
  budget: "",
  timeline: ""
};

export function NewProject({ openProject }) {
  const [form, setForm] = useState(initial);
  const queryClient = useQueryClient();
  const mutation = useMutation(api.createProject, {
    onSuccess: (project) => {
      queryClient.invalidateQueries("projects");
      openProject(project._id);
    }
  });

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-3xl font-black text-ink">New Venture Blueprint</h2>
      <p className="mt-1 text-sm text-black/60">Give the agents enough context to produce focused strategy instead of generic startup theater.</p>
      <Panel className="mt-6">
        <form
          className="grid gap-5 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            mutation.mutate(form);
          }}
        >
          <Field label="Startup Name">
            <Input required value={form.startupName} onChange={(event) => update("startupName", event.target.value)} />
          </Field>
          <Field label="Industry">
            <Input value={form.industry} onChange={(event) => update("industry", event.target.value)} />
          </Field>
          <Field label="Country">
            <Input value={form.country} onChange={(event) => update("country", event.target.value)} />
          </Field>
          <Field label="Target Users">
            <Input value={form.targetUsers} onChange={(event) => update("targetUsers", event.target.value)} />
          </Field>
          <Field label="Budget">
            <Input value={form.budget} onChange={(event) => update("budget", event.target.value)} />
          </Field>
          <Field label="Timeline">
            <Input value={form.timeline} onChange={(event) => update("timeline", event.target.value)} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Startup Idea">
              <Textarea required value={form.idea} onChange={(event) => update("idea", event.target.value)} />
            </Field>
          </div>
          {mutation.error ? <p className="md:col-span-2 rounded-md bg-flame/10 p-3 text-sm font-semibold text-flame">{mutation.error.message}</p> : null}
          <div className="md:col-span-2">
            <Button type="submit" loading={mutation.isLoading}>
              Create project
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  );
}
