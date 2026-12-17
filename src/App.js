import React, { useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Work from './pages/Work/Work';
import Personal from './pages/Personal/Personal';
import { backgroundImages } from './data';
import './App.css';

function App() {
  // Select a different random painting for each page
  const [workBg, personalBg] = useMemo(() => {
    const shuffled = [...backgroundImages].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 2);
  }, []);

  return (
    <div className="app">
      <Routes>
        <Route path="/work/:tile?/:entry?" element={<Work bgImage={workBg} />} />
        <Route path="/personal/:tile?" element={<Personal bgImage={personalBg} />} />
        <Route path="*" element={<Navigate to="/work" replace />} />
      </Routes>
    </div>
  );
}

export default App;
