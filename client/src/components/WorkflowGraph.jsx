import ReactFlow, { Background, Controls, Handle, Position } from "reactflow";
import "reactflow/dist/style.css";
import { Badge } from "./ui.jsx";

function AgentNode({ data }) {
  return (
    <div className="workflow-node">
      <Handle type="target" position={Position.Top} />
      <p className="text-sm font-bold text-ink">{data.label}</p>
      <div className="mt-2">
        <Badge tone={data.status}>{data.status.replaceAll("_", " ")}</Badge>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = { agent: AgentNode };

export function WorkflowGraph({ workflow = [] }) {
  const nodes = workflow.map((node, index) => ({
    id: node.key,
    type: "agent",
    position: { x: 40 + (index % 3) * 280, y: Math.floor(index / 3) * 150 },
    data: node
  }));

  const edges = workflow.slice(1).map((node, index) => ({
    id: `${workflow[index].key}-${node.key}`,
    source: workflow[index].key,
    target: node.key,
    animated: node.status === "running",
    style: { stroke: "#246a73" }
  }));

  return (
    <div className="h-[520px] overflow-hidden rounded-lg border border-line bg-white">
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
        <Background color="#deded8" gap={18} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
