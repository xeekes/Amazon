import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function CategoryTree() {
  const [tree, setTree] = useState([]);

  useEffect(() => {
    axios
      .get("/categories/tree")
      .then((res) => setTree(res.data))
      .catch((err) => console.error("Failed to load category tree", err));
  }, []);

  const renderTree = (nodes, depth = 0) => (
    <ul style={{ paddingLeft: `${depth * 20}px` }}>
      {nodes.map((node) => (
        <li key={node.id}>
          <strong>{node.name}</strong>
          {node.subcategories?.length > 0 &&
            renderTree(node.subcategories, depth + 1)}
        </li>
      ))}
    </ul>
  );

  return <div>{renderTree(tree)}</div>;
}
