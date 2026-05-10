// src/App.jsx
import React, { useState } from 'react';
import './styles.css';
import { View1 } from './View1';
import { View2 } from './View2'; // Now imported separately
import { View3 } from './View3';
import { View4 } from './View4';
import { useOrgData } from './data'; // Import the new hook

export default function App() {
  // Pass the path to your CSV file (assuming it's in the public folder)
  const { treeData: orgTree, loading } = useOrgData('/data.csv'); 

  const [currentView, setCurrentView] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedL5, setSelectedL5] = useState('');
  const [selectedL4, setSelectedL4] = useState('');

  // Show a loading screen while CSV parses
  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '20%' }}>Loading Hierarchy Data...</div>;
  }

  // Fallback if data fails to load
  if (!orgTree) {
    return <div>Error loading data.</div>;
  }

  const navigateToView2 = (l5Name) => {
    setSelectedL5(l5Name);
    setCurrentView(2);
  };

  const navigateToView3 = (l4Name) => {
    setSelectedL4(l4Name);
    setCurrentView(3);
  };

  return (
    <div className="ppt-slide">
      <div className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? 'Collapse ←' : '→'}
        </button>
        {sidebarOpen && (
          <>
            <button onClick={() => setCurrentView(1)}>Executive Summary</button>
            <button onClick={() => setCurrentView(2)}>Manager Grid</button>
            <button onClick={() => setCurrentView(3)}>Hierarchy Tree</button>
            <button onClick={() => setCurrentView(4)}>Headcount Drilldown</button>
          </>
        )}
      </div>

      <div className="main-content">
        {currentView === 1 && <View1 tree={orgTree} onSelectL5={navigateToView2} />}
        {currentView === 2 && <View2 tree={orgTree} selectedL5={selectedL5} setSelectedL5={setSelectedL5} onSelectL4={navigateToView3} />}
        {currentView === 3 && <View3 tree={orgTree} selectedL4={selectedL4} setSelectedL4={setSelectedL4} />}
        {currentView === 4 && <View4 tree={orgTree} selectedL4={selectedL4} setSelectedL4={setSelectedL4} />}
      </div>
    </div>
  );
}