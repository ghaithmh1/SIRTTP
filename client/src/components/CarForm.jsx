import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function CarForm() {
  const [car, setCar] = useState({
    name: '',
    model: '',
    serie: '',
    registrationCard: '',
    insurance: '',
    mileage: ''
  });
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) {
      const fetchCar = async () => {
        try {
          const res = await axios.get(`/api/cars/${id}`);
          setCar(res.data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchCar();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.patch(`/api/cars/${id}`, car);
      } else {
        await axios.post('/api/cars', car);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="car-form">
     
 <h2>{isEdit ? 'Edit Car' : 'Add New Car'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={car.name}
            onChange={handleChange}
            required
          />
        </div>
        
        {/* Add similar form groups for other fields */}
        
        <button type="submit" className="btn btn-primary">
          {isEdit ? 'Update' : 'Add'} Car
        </button>
      </form>
    </div>
  );
}

export default CarForm;






