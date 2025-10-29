import React, { useState, useEffect } from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

const buildTree = (data, parentId = null, path = "$", x = 0, y = 0, level = 0) => {
  let nodes = [];
  let edges = [];

  const nodeId = path;
  const type = Array.isArray(data)
    ? "array"
    : typeof data === "object" && data !== null
      ? "object"
      : "primitive";

  const color =
    type === "object" ? "#8e44ad" : type === "array" ? "#27ae60" : "#e67e22";

  const label =
    type === "primitive"
      ? `${path.split(".").pop()}: ${JSON.stringify(data)}`
      : path.split(".").pop() || "$";

  nodes.push({
    id: nodeId,
    data: { label },
    position: { x: x + level * 220, y: y },
    style: {
      border: "1px solid #333",
      padding: 10,
      borderRadius: 5,
      background: color,
      color: "#fff",
      minWidth: 100,
      textAlign: "center",
      fontSize: 12,
    },
    baseColor: color, // store default color
  });

  if (parentId) {
    edges.push({
      id: parentId + "-" + nodeId,
      source: parentId,
      target: nodeId,
      animated: false,
      style: { stroke: "#333" },
    });
  }

  if (type === "object") {
    let offset = 0;
    for (const key in data) {
      const childPath = path === "$" ? `$.${key}` : `${path}.${key}`;
      const result = buildTree(data[key], nodeId, childPath, x, y + offset + 120, level + 1);
      nodes = nodes.concat(result.nodes);
      edges = edges.concat(result.edges);
      offset += result.nodes.length * 40;
    }
  } else if (type === "array") {
    data.forEach((item, i) => {
      const childPath = `${path}[${i}]`;
      const result = buildTree(item, nodeId, childPath, x, y + (i + 1) * 150, level + 1);
      nodes = nodes.concat(result.nodes);
      edges = edges.concat(result.edges);
    });
  }

  return { nodes, edges };
};

const JsonTree = ({ data, searchPath, setMessage }) => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const { nodes, edges } = buildTree(data);
    setElements([...nodes, ...edges]);
  }, [data]);

  useEffect(() => {
    if (!searchPath) return;

    setElements((els) =>
      els.map((el) => {
        // only handle nodes (edges have no source)
        if (!el.source) {
          if (el.id === searchPath.trim()) {
            return {
              ...el,
              style: {
                ...el.style,
                border: "3px solid red",
                background: "#ff7675",
              },
            };
          } else {
            // restore original color for others
            return {
              ...el,
              style: {
                ...el.style,
                border: "1px solid #333",
                background: el.baseColor || el.style.background,
              },
            };
          }
        }
        return el;
      })
    );

    const match = elements.find((el) => el.id === searchPath.trim());
    if (match) setMessage(" Match found!");
    else setMessage(" No match found!");
  }, [searchPath]);

  const nodes = elements.filter((e) => !e.source);
  const edges = elements.filter((e) => e.source);

  return (
    <ReactFlow nodes={nodes} edges={edges} fitView style={{ width: "100%", height: "100%" }}>
      <Background color="#aaa" gap={16} />
      <Controls />
    </ReactFlow>
  );
};

export default JsonTree;