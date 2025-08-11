import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function CarList() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get('/api/cars');
        setCars(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCars();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/cars/${id}`);
      setCars(cars.filter(car => car._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="car-list">
      <h2>My Cars</h2>
      <Link to="/add-car" className="btn btn-primary">Add New Car</Link>
      <div className="cars-grid">
        {cars.map(car => (
          <div key={car._id} className="car-card">
            <h3>{car.name} - {car.model}</h3>
            <p>Series: {car.serie}</p>
            <p>Mileage: {car.mileage} km</p>
            <div className="car-actions">
              <Link to={`/edit-car/${car._id}`} className="btn btn-secondary">Edit</Link>
              <button onClick={() => handleDelete(car._id)} className="btn btn-danger">Delete</button>
              <Link to={`/car/${car._id}`} className="btn btn-info">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CarList;