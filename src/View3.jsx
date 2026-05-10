// src/View3.jsx
import React, { useState, useMemo } from 'react';

const TreeNode = ({ node, searchTerm }) => {
  // Auto expand if search term is found in children
  const isSearchMatch = searchTerm && JSON.stringify(node).toLowerCase().includes(searchTerm.toLowerCase());
  const [isExpanded, setIsExpanded] = useState(false);

  // Determine if open based on state or active search match
  const open = isExpanded || (searchTerm && isSearchMatch);
  
  // Prompt req: light green if NO ABC/ABC America employees, else blue.
  const bgColorClass = !node.hasABC ? 'box-blue' : 'box-green';

  return (
    <div className="tree-node">
      <div className={`tree-box ${bgColorClass}`} onClick={() => setIsExpanded(!isExpanded)}>
        <strong>{node.name}</strong> ({node.title})
        <div style={{ fontSize: '11px', marginTop: '4px' }}>
          Total: {node.counts.total} | ABC Am: {node.counts['ABC America']} | ABC: {node.counts['ABC']}
        </div>
      </div>
      {open && node.children.length > 0 && (
        <div className="tree-children">
          {node.children.map(child => <TreeNode key={child.name} node={child} searchTerm={searchTerm} />)}
        </div>
      )}
    </div>
  );
};

export const View3 = ({ tree, selectedL4, setSelectedL4 }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Extract all L4s for the dropdown
  const allL4s = useMemo(() => {
    let l4s = [];
    tree.children.forEach(l5 => { l4s = [...l4s, ...l5.children]; });
    return l4s;
  }, [tree]);

  const activeL4Node = allL4s.find(n => n.name === selectedL4) || allL4s[0];

  return (
    <div>
      <h2>Hierarchy Tree</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <select value={selectedL4} onChange={(e) => setSelectedL4(e.target.value)}>
          {allL4s.map(n => <option key={n.name} value={n.name}>{n.name}</option>)}
        </select>
        <input 
          type="text" 
          placeholder="Search employees to expand tree..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>

      {activeL4Node && (
        <div style={{ marginTop: '20px' }}>
          <div className="emp-box box-blue" style={{ display: 'inline-block', marginBottom: '20px' }}>
            <h3>{activeL4Node.name} - {activeL4Node.title}</h3>
          </div>
          <TreeNode node={activeL4Node} searchTerm={searchTerm} />
        </div>
      )}
    </div>
  );
};