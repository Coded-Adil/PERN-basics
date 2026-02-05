import Car from './components/Car';
import { useState, useEffect } from 'react';

const App = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch('/api/v1/cars')
      .then((response) => response.json())
      .then((data) => setCars(data))
      .catch((error) => console.log('Error fetching cars:', error));

  }, []);


  return (
    <div>
      <h1>Welcome to the Car Store</h1>

      <ul>
        {cars.map((car) => (
          <Car key={car.id} {...car} />
        ))}
      </ul>
    </div>
  );
};

export default App;