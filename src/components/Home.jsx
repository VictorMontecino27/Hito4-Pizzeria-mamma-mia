import React, { useState, useEffect } from 'react'; // Importamos los Hooks necesarios
import Header from './Header';
import CardPizza from './CardPizza';

// Ya no se importa pizzas.js aquí

const Home = () => {
  // Definimos estados para la data, la carga y el error
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Hook useEffect para consumir la API de todas las pizzas
  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/pizzas'); // Endpoint de todas las pizzas
        
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setPizzas(data); 
        setError(null);
      } catch (err) {
        console.error("Error al obtener las pizzas:", err);
        // Mensaje de error útil (que ya habías implementado)
        setError("Error al cargar el menú de pizzas. Asegúrate de que el backend esté levantado en el puerto 5000.");
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []); // Se ejecuta solo al montar el componente

  if (loading) return <div className="container my-5"><p>Cargando menú de pizzas...</p></div>;
  if (error) return <div className="container my-5"><p className="text-danger">{error}</p></div>;
  
  return (
    <div>
      <Header />

      <div className="container my-4">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {pizzas.map((pizza) => (
            <div className="col" key={pizza.id}>
              <CardPizza
                id={pizza.id}
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;