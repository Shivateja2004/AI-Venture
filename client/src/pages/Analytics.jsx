import { useQuery } from "react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "../services/api.js";
import { Panel } from "../components/ui.jsx";

export function Analytics() {
  const { data, isLoading } = useQuery("analytics", api.analytics);
  if (isLoading) return <Panel>Loading analytics...</Panel>;

  const stats = [
    ["Projects", data.projects],
    ["Agent Runs", data.agentRuns],
    ["Completion Rate", `${data.completionRate}%`],
    ["Token Usage", data.tokenUsage],
    ["Avg Runtime", `${data.averageRuntime}ms`]
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-black text-ink">Analytics</h2>
      <p className="mt-1 text-sm text-black/60">Runtime, completion, token, and agent usage metrics.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-5">
        {stats.map(([label, value]) => (
          <Panel key={label}>
            <p className="text-xs font-bold uppercase tracking-wide text-black/45">{label}</p>
            <p className="mt-2 text-2xl font-black text-ink">{value}</p>
          </Panel>
        ))}
      </div>
      <Panel className="mt-5">
        <h3 className="mb-4 text-lg font-black">Most Used Agents</h3>
        <div className="h-80">
          <ResponsiveContainer>
            <BarChart data={data.mostUsedAgents}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="agentKey" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#cf5c36" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}
