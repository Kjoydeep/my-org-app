// src/View4.jsx
import React, { useMemo } from 'react';

export const View4 = ({ tree, selectedL4, setSelectedL4 }) => {
  // Extract all L4s for dropdown
  const allL4s = useMemo(() => {
    let l4s = [];
    tree.children.forEach(l5 => { l4s = [...l4s, ...l5.children]; });
    return l4s;
  }, [tree]);

  const activeL4Node = allL4s.find(n => n.name === selectedL4) || allL4s[0];

  const flattenHierarchy = (node, depth = 0) => {
    if (!node) return [];
    let rows = [{ ...node, depth }];
    node.children.forEach(child => {
      rows = [...rows, ...flattenHierarchy(child, depth + 1)];
    });
    return rows;
  };

  const tableRows = flattenHierarchy(activeL4Node);

  return (
    <div>
      <h2>Headcount Drilldown</h2>
      <select value={selectedL4} onChange={(e) => setSelectedL4(e.target.value)}>
        {allL4s.map(n => <option key={n.name} value={n.name}>{n.name}</option>)}
      </select>

      <div style={{ overflowX: 'auto', marginTop: '20px' }}>
        <table>
          <thead>
            <tr>
              <th>Supervisor Level 4 Name (Sub-reports)</th>
              <th>Blank Header</th>
              <th>Blank Header</th>
              <th>HC ABC America</th>
              <th>HC ABC</th>
              <th>HC Others</th>
              <th>Total ABC + ABC America</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, idx) => {
              const othersCount = row.counts['others'] + row.counts['Full Time Employee'];
              const abcTotal = row.counts['ABC America'] + row.counts['ABC'];
              return (
                <tr key={idx}>
                  <td style={{ paddingLeft: `${row.depth * 20 + 10}px` }}>
                    {row.depth > 0 ? '↳ ' : ''}{row.name} ({row.title})
                  </td>
                  <td></td>
                  <td></td>
                  <td>{row.counts['ABC America']}</td>
                  <td>{row.counts['ABC']}</td>
                  <td>{othersCount}</td>
                  <td><strong>{abcTotal}</strong></td>
                  <td>{abcTotal > 0 ? 'ABC Affiliated' : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};