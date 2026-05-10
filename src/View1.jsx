// src/View1.jsx (Acts as View 1 & 2 depending on props)
import React from 'react';

export const View1 = ({ tree, activeView2, selectedL5, setSelectedL5, onSelectL5, onSelectL4 }) => {
  const l5Nodes = tree.children;
  
  if (activeView2) {
    // VIEW 2 Logic
    const activeL5Node = l5Nodes.find(n => n.name === selectedL5) || l5Nodes[0];
    const l4Nodes = activeL5Node ? activeL5Node.children : [];

    return (
      <div>
        <h2>Manager View</h2>
        <select value={selectedL5} onChange={(e) => setSelectedL5(e.target.value)}>
          <option value="">Select a Level 5 Supervisor...</option>
          {l5Nodes.map(n => <option key={n.name} value={n.name}>{n.name}</option>)}
        </select>

        <div className="grid-container">
          {l4Nodes.map(node => (
            <div 
              key={node.name} 
              className={`emp-box ${node.hasABC ? 'box-green' : 'box-blue'}`}
              onClick={() => onSelectL4(node.name)}
            >
              <h3>{node.name}</h3>
              <p>{node.title} - {node.unit}</p>
              <hr style={{ borderColor: 'rgba(255,255,255,0.2)'}}/>
              <p>ABC America: {node.counts['ABC America']}</p>
              <p>ABC: {node.counts['ABC']}</p>
              <p>Others: {node.counts['others'] + node.counts['Full Time Employee']}</p>
              <p><strong>Total: {node.counts.total}</strong></p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // VIEW 1 Logic
  return (
    <div>
      <h2>Executive Summary</h2>
      <div className="grid-container">
        {l5Nodes.map(node => (
          <div key={node.name} className="emp-box box-blue" onClick={() => onSelectL5(node.name)}>
            <h3>{node.name}</h3>
            <p>{node.title} - {node.unit}</p>
            <p style={{ marginTop: '15px' }}><strong>Total Headcount: {node.counts.total}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};