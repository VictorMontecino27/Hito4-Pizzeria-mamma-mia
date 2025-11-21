import React from 'react';
import { Link } from 'react-router-dom'; // Importar Link para la navegación

const CardPizza = ({ id, name, price, ingredients, img }) => {
  
  const formatearPrecio = (valor) => {
    return valor.toLocaleString('es-CL');
  };

  return (
    <div className="card h-100">
      <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
      <div className="card-body">
        <h5 className="card-title text-capitalize fw-bold">{name}</h5>
        <hr />
        <p className="card-text"><b>Ingredientes:</b></p>
        <ul>
          {ingredients.map((ingrediente, index) => (
            <li key={index} className="text-capitalize">
              🍕 {ingrediente}
            </li>
          ))}
        </ul>
      </div>
      <div className="card-footer text-center bg-white border-0 pb-3">
        <h4 className="mb-3">Precio: ${formatearPrecio(price)}</h4>
        
        {/* Usamos <Link> para navegar a la ruta de detalle */}
        <Link to={`/pizza/${id}`} className="btn btn-info mx-1">Ver Más</Link>
        <button className="btn btn-danger mx-1">Añadir</button>
      </div>
    </div>
  );
};

export default CardPizza;