// src/View2.jsx
import React from 'react';

export const View2 = ({ tree, selectedL5, setSelectedL5, onSelectL4 }) => {
  const l5Nodes = tree.children;
  
  // Default to the selected L5, or the first one in the list if none selected
  const activeL5Node = l5Nodes.find(n => n.name === selectedL5) || l5Nodes[0];
  const l4Nodes = activeL5Node ? activeL5Node.children : [];

  return (
    <div>
      <h2>Manager View</h2>
      
      {/* Filter to choose direct CEO reportee (L5) */}
      <select value={selectedL5} onChange={(e) => setSelectedL5(e.target.value)}>
        <option value="">Select a Level 5 Supervisor...</option>
        {l5Nodes.map(n => (
          <option key={n.name} value={n.name}>{n.name}</option>
        ))}
      </select>

      <div className="grid-container">
        {l4Nodes.map(node => (
          <div 
            key={node.name} 
            // Color light green if ABC/ABC America employees exist in hierarchy, else blue
            className={`emp-box ${node.hasABC ? 'box-green' : 'box-blue'}`}
            onClick={() => onSelectL4(node.name)}
          >
            <h3>{node.name}</h3>
            <p>{node.title} - {node.unit}</p>
            <hr style={{ borderColor: 'rgba(255,255,255,0.2)'}}/>
            <p>ABC America: {node.counts['ABC America'] || 0}</p>
            <p>ABC: {node.counts['ABC'] || 0}</p>
            <p>Others: {(node.counts['others'] || 0) + (node.counts['Full Time Employee'] || 0)}</p>
            <p><strong>Total: {node.counts.total}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};