// src/data.js
import { useState, useEffect } from 'react';
import Papa from 'papaparse';

// Helper to build hierarchy and calculate rollups (Same logic as before)
const buildHierarchy = (data) => {
  const root = { name: 'CEO John', title: 'CEO', unit: 'Executive', children: [], level: 6 };
  const nodeMap = { 'CEO John': root };

  // First pass: Build the tree
  data.forEach(row => {
    let parent = root;
    for (let i = 5; i >= 1; i--) {
      const nodeName = row[`Supervisor_level${i}`];
      if (!nodeName) break; // Stop if the level is blank
      
      if (!nodeMap[nodeName]) {
        const newNode = {
          name: nodeName,
          title: row[`Supervisor_level${i}_title`] || `Director L${i}`, 
          unit: row[`Supervisor_level${i}_unit`] || `Unit ${i}`,      
          children: [],
          level: i,
          vendor: row.vendor || 'Full Time Employee'
        };
        nodeMap[nodeName] = newNode;
        parent.children.push(newNode);
      }
      parent = nodeMap[nodeName];
    }
  });

  // Second pass: Calculate roll-up counts bottom-up
  // src/data.js

const calculateCounts = (node) => {
  // 1. Initialize counts with this specific person's vendor
  let counts = { 
    total: 1, // Count the current person
    'ABC America': 0, 
    'ABC': 0, 
    'others': 0, 
    'Full Time Employee': 0 
  };

  // Assign the current person to their vendor category
  if (node.vendor === 'ABC America') counts['ABC America'] = 1;
  else if (node.vendor === 'ABC') counts['ABC'] = 1;
  else counts['others'] = 1; // "Full Time Employee" and "others" both fall into "others" for summary

  // 2. Add counts from all children recursively
  node.children.forEach(child => {
    const childCounts = calculateCounts(child);
    counts.total += childCounts.total;
    counts['ABC America'] += childCounts['ABC America'];
    counts['ABC'] += childCounts['ABC'];
    counts['others'] += childCounts['others'];
  });

  node.counts = counts;
  // Box colors depend on if ANYONE in the hierarchy (including self) is ABC
  node.hasABC = (counts['ABC America'] > 0 || counts['ABC'] > 0);
  
  return counts;
};

  calculateCounts(root);
  return root; 
};

// Custom Hook to load and parse CSV asynchronously
export const useOrgData = (csvUrl) => {
  const [treeData, setTreeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Papa.parse(csvUrl, {
      download: true,       // Fetches the file from the URL/public folder
      header: true,         // Uses the first row as object keys
      skipEmptyLines: true,
      complete: (results) => {
        const processedTree = buildHierarchy(results.data);
        setTreeData(processedTree);
        setLoading(false);
      },
      error: (error) => {
        console.error("Error reading CSV:", error);
        setLoading(false);
      }
    });
  }, [csvUrl]);

  return { treeData, loading };
};