import { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from "reactflow";
import "reactflow/dist/style.css";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

const nodeTypes = [
  { type: "start", label: "Start", color: "bg-green-500" },
  { type: "projectType", label: "Project Type", color: "bg-blue-500" },
  { type: "trainingRequired", label: "Training Required", color: "bg-purple-500" },
  { type: "trainingType", label: "Training Type", color: "bg-indigo-500" },
  { type: "vendorAssignment", label: "Vendor Assignment", color: "bg-yellow-500" },
  { type: "certification", label: "Certification", color: "bg-pink-500" },
  { type: "interview", label: "Interview", color: "bg-orange-500" },
  { type: "offer", label: "Offer", color: "bg-teal-500" },
  { type: "hire", label: "Hire", color: "bg-red-500" },
];

const WorkflowBuilder = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [project, setProject] = useState(null);

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  const fetchProject = async () => {
    try {
      const { data } = await axios.get(`/projects/${projectId}`);
      setProject(data);
      
      if (data.workflow && data.workflow.nodes) {
        setNodes(data.workflow.nodes);
        setEdges(data.workflow.edges || []);
      }
    } catch (error) {
      console.error("Error fetching project:", error);
    }
  };

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = (nodeType) => {
    const newNode = {
      id: `${nodeType.type}-${Date.now()}`,
      type: "default",
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: nodeType.label },
      style: {
        background: nodeType.color.replace("bg-", "#"),
        color: "white",
        border: "1px solid #222",
        borderRadius: "8px",
        padding: "10px",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const saveWorkflow = async () => {
    try {
      await axios.put(`/projects/${projectId}`, {
        workflow: { nodes, edges },
      });
      alert("Workflow saved successfully!");
      navigate("/projects");
    } catch (error) {
      alert("Error saving workflow");
      console.error(error);
    }
  };

  const clearWorkflow = () => {
    if (window.confirm("Are you sure you want to clear the workflow?")) {
      setNodes([]);
      setEdges([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Workflow Builder
          </h1>
          {project && (
            <p className="text-gray-600">
              Project: {project.name} ({project.type})
            </p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-4">
          <h3 className="text-lg font-bold mb-3">Add Nodes</h3>
          <div className="flex flex-wrap gap-2">
            {nodeTypes.map((nodeType) => (
              <button
                key={nodeType.type}
                onClick={() => addNode(nodeType)}
                className={`${nodeType.color} text-white px-4 py-2 rounded-lg hover:opacity-80 transition text-sm`}
              >
                + {nodeType.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <p>Nodes: {nodes.length} | Edges: {edges.length}</p>
            <p className="text-xs mt-1">
              Drag nodes to position them. Click and drag from one node to another to connect them.
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={clearWorkflow}
              className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Clear
            </button>
            <button
              onClick={saveWorkflow}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Save Workflow
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md" style={{ height: "600px" }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-bold text-blue-800 mb-2">Workflow Guide</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Start with a "Start" node</li>
            <li>• Add "Project Type" to define onsite/offsite</li>
            <li>• Add "Training Required" and "Training Type" nodes</li>
            <li>• Assign vendors with "Vendor Assignment"</li>
            <li>• Add "Certification" if required</li>
            <li>• Follow with "Interview", "Offer", and "Hire" nodes</li>
            <li>• Connect nodes by dragging from one to another</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkflowBuilder;
