import { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
} from "reactflow";
import "reactflow/dist/style.css";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

// Custom editable node component
const EditableNode = ({ data, id }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(data.label);

  const handleDoubleClick = () => {
    if (!data.options || data.options.length === 0) {
      setIsEditing(true);
    }
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (data.onLabelChange) {
      data.onLabelChange(id, label);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleBlur();
    }
  };

  const handleSelectChange = (e) => {
    const newLabel = e.target.value;
    setLabel(newLabel);
    if (data.onLabelChange) {
      data.onLabelChange(id, newLabel);
    }
  };

  const handleDelete = () => {
    if (data.onDelete) {
      data.onDelete(id);
    }
  };

  return (
    <div
      style={{
        background: data.color,
        color: "white",
        border: "2px solid #222",
        borderRadius: "8px",
        padding: "12px 16px",
        minWidth: "180px",
        position: "relative",
      }}
    >
      <Handle type="target" position={Position.Top} />
      
      {/* Node Type Name */}
      <div className="text-center font-bold text-xs mb-2 uppercase tracking-wide opacity-90">
        {data.nodeTypeName}
      </div>

      {/* Value Section */}
      {data.options && data.options.length > 0 ? (
        // Dropdown for nodes with predefined options
        <select
          value={label}
          onChange={handleSelectChange}
          className="w-full bg-white text-gray-800 px-2 py-1.5 rounded text-sm font-semibold text-center cursor-pointer border border-gray-300"
          style={{ minWidth: "140px" }}
        >
          {data.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : isEditing ? (
        // Text input for free-form editing
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          autoFocus
          className="w-full bg-white text-gray-800 px-2 py-1.5 rounded text-sm font-semibold text-center border border-gray-300"
          style={{ minWidth: "140px" }}
        />
      ) : (
        // Display label (double-click to edit)
        <div
          onDoubleClick={handleDoubleClick}
          className="text-center font-semibold text-sm cursor-pointer bg-white bg-opacity-20 rounded px-2 py-1.5"
          title="Double-click to edit"
        >
          {label}
        </div>
      )}

      <button
        onClick={handleDelete}
        className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold shadow-lg"
        title="Delete node"
      >
        ×
      </button>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

const nodeTypes = [
  { 
    type: "start", 
    label: "Start", 
    color: "bg-green-500", 
    hex: "#22c55e",
    options: null
  },
  { 
    type: "projectType", 
    label: "Project Type", 
    color: "bg-blue-500", 
    hex: "#3b82f6",
    options: ["Onsite", "Offsite"]
  },
  { 
    type: "trainingRequired", 
    label: "Training Required", 
    color: "bg-purple-500", 
    hex: "#a855f7",
    options: ["Yes", "No"]
  },
  { 
    type: "trainingType", 
    label: "Training Type", 
    color: "bg-indigo-500", 
    hex: "#6366f1",
    options: ["Computer Skills", "Business Skills", "Logic Skills"]
  },
  { 
    type: "vendorAssignment", 
    label: "Vendor Assignment", 
    color: "bg-yellow-500", 
    hex: "#eab308",
    options: null
  },
  { 
    type: "certification", 
    label: "Certification", 
    color: "bg-pink-500", 
    hex: "#ec4899",
    options: ["Required", "Optional", "Not Required"]
  },
  { 
    type: "interview", 
    label: "Interview", 
    color: "bg-orange-500", 
    hex: "#f97316",
    options: ["Scheduled", "Pending", "Completed"]
  },
  { 
    type: "offer", 
    label: "Offer", 
    color: "bg-teal-500", 
    hex: "#14b8a6",
    options: ["Sent", "Accepted", "Rejected"]
  },
  { 
    type: "hire", 
    label: "Hire", 
    color: "bg-red-500", 
    hex: "#ef4444",
    options: ["Hired", "Onboarding", "Active"]
  },
];

const customNodeTypes = {
  editableNode: EditableNode,
};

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

  const handleLabelChange = useCallback((nodeId, newLabel) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, label: newLabel } }
          : node
      )
    );
  }, [setNodes]);

  const handleDeleteNode = useCallback((nodeId) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
  }, [setNodes, setEdges]);

  const addNode = (nodeType) => {
    const defaultLabel = nodeType.options ? nodeType.options[0] : nodeType.label;
    
    const newNode = {
      id: `${nodeType.type}-${Date.now()}`,
      type: "editableNode",
      position: { x: Math.random() * 400 + 100, y: Math.random() * 400 + 50 },
      data: { 
        label: defaultLabel,
        nodeTypeName: nodeType.label,
        color: nodeType.hex,
        options: nodeType.options,
        onLabelChange: handleLabelChange,
        onDelete: handleDeleteNode,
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
            nodeTypes={customNodeTypes}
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
            <li>• <strong>Use dropdown to select predefined options</strong></li>
            <li>• <strong>Double-click nodes without dropdowns to edit text</strong></li>
            <li>• <strong>Click the × button to delete a node</strong></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkflowBuilder;
