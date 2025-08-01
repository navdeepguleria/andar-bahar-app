import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Game from './pages/Game';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:sessionId" element={<Game />} />
        <Route path="/result/:sessionId" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;