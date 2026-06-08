import { Download, Mail, Play, RefreshCw, Save, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { Markdown } from "../components/Markdown.jsx";
import { WorkflowGraph } from "../components/WorkflowGraph.jsx";
import { Badge, Button, Field, Input, Panel, Textarea } from "../components/ui.jsx";
import { api } from "../services/api.js";

export function ProjectDetail({ projectId }) {
  const queryClient = useQueryClient();
  const [selectedKey, setSelectedKey] = useState("");
  const [email, setEmail] = useState("");
  const [draft, setDraft] = useState("");
  const { data, isLoading } = useQuery(["project", projectId], () => api.project(projectId), {
    enabled: Boolean(projectId),
    onSuccess: (payload) => {
      const first = payload.reports[0] || null;
      if (!selectedKey && first) setSelectedKey(first.agentKey);
    }
  });

  const invalidate = () => {
    queryClient.invalidateQueries(["project", projectId]);
    queryClient.invalidateQueries("projects");
    queryClient.invalidateQueries("analytics");
  };
  const runNext = useMutation(() => api.runNext(projectId), { onSuccess: invalidate });
  const runAuto = useMutation(() => api.runAuto(projectId), { onSuccess: invalidate });
  const approve = useMutation((key) => api.approveAgent(projectId, key), { onSuccess: invalidate });
  const edit = useMutation(({ key, markdown }) => api.editAgent(projectId, key, markdown), { onSuccess: invalidate });
  const emailMutation = useMutation(() => api.email(projectId, email));
  const exportMutation = useMutation((type) => api.downloadExport(projectId, type));

  const project = data?.project;
  const reports = data?.reports || [];
  const selectedReport = reports.find((report) => report.agentKey === selectedKey) || reports.at(-1);
  const scoreData = useMemo(() => {
    const score = project?.score || {};
    return [
      { subject: "Demand", value: score.marketDemand || 0 },
      { subject: "Competition", value: score.competition || 0 },
      { subject: "Revenue", value: score.revenuePotential || 0 },
      { subject: "Tech", value: score.technicalFeasibility || 0 },
      { subject: "Execution", value: score.executionComplexity || 0 }
    ];
  }, [project]);

  if (isLoading || !project) return <Panel>Loading project...</Panel>;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-black text-ink">{project.startupName}</h2>
            <Badge tone={project.status}>{project.status.replaceAll("_", " ")}</Badge>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-black/65">{project.idea}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button loading={runNext.isLoading} onClick={() => runNext.mutate()}>
            <Play className="h-4 w-4" />
            Run next
          </Button>
          <Button variant="secondary" loading={runAuto.isLoading} onClick={() => runAuto.mutate()}>
            <Wand2 className="h-4 w-4" />
            Auto mode
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel>
          <WorkflowGraph workflow={project.workflow} />
        </Panel>
        <Panel>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">Startup Health</h3>
            <span className="text-3xl font-black text-marine">{project.score?.overall || 0}</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <RadarChart data={scoreData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                <Radar dataKey="value" fill="#246a73" fillOpacity={0.35} stroke="#246a73" />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-2">
            {["markdown", "json", "pdf"].map((type) => (
              <button key={type} onClick={() => exportMutation.mutate(type)} className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-line bg-white px-3 text-sm font-bold hover:border-ink">
                <Download className="h-4 w-4" />
                Download {type.toUpperCase()}
              </button>
            ))}
          </div>
          <form
            className="mt-4 grid gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              emailMutation.mutate();
            }}
          >
            <Field label="Email blueprint">
              <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="investor@example.com" />
            </Field>
            <Button variant="secondary" loading={emailMutation.isLoading} disabled={!email}>
              <Mail className="h-4 w-4" />
              Send reports
            </Button>
            {emailMutation.data ? <p className="text-sm font-semibold text-moss">{emailMutation.data.message}</p> : null}
          </form>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[300px_1fr]">
        <Panel>
          <h3 className="mb-3 text-lg font-black">Reports</h3>
          <div className="grid gap-2">
            {project.workflow.map((node) => {
              const report = reports.find((item) => item.agentKey === node.key);
              return (
                <button
                  key={node.key}
                  onClick={() => {
                    setSelectedKey(node.key);
                    if (report) setDraft(report.markdown);
                  }}
                  className={`rounded-md border p-3 text-left transition ${selectedKey === node.key ? "border-ink bg-cloud" : "border-line bg-white hover:border-ink"}`}
                >
                  <p className="text-sm font-bold">{node.label}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <Badge tone={node.status}>{node.status}</Badge>
                    {report?.approved ? <Badge tone="approved">approved</Badge> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel>
          {selectedReport ? (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black">{selectedReport.title}</h3>
                <div className="flex gap-2">
                  <Button variant="secondary" loading={approve.isLoading} onClick={() => approve.mutate(selectedReport.agentKey)}>
                    <Save className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setDraft(selectedReport.markdown);
                    }}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Edit
                  </Button>
                </div>
              </div>
              {draft ? (
                <div className="grid gap-3">
                  <Textarea className="min-h-[420px]" value={draft} onChange={(event) => setDraft(event.target.value)} />
                  <div>
                    <Button
                      loading={edit.isLoading}
                      onClick={() => {
                        edit.mutate({ key: selectedReport.agentKey, markdown: draft });
                        setDraft("");
                      }}
                    >
                      Save edit
                    </Button>
                  </div>
                </div>
              ) : (
                <Markdown content={selectedReport.markdown} />
              )}
            </>
          ) : (
            <div className="rounded-lg border border-dashed border-line p-8 text-center text-black/60">Run the first agent to generate a report.</div>
          )}
        </Panel>
      </div>
    </div>
  );
}
