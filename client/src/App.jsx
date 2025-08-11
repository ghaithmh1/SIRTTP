// client/src/App.jsx
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import CarForm from './components/CarForm';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<CarForm />} />
        {/* Add more routes here if necessary */}
      </Routes>
    </div>
  );
}

export default App;
