import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddSchool from './pages/AddSchool';
import ViewSchools from './pages/ViewSchools';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-school" element={<AddSchool />} />
        <Route path="/view-schools" element={<ViewSchools />} />
      </Routes>
    </Router>
  );
}

export default App;
