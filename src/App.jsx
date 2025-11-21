import React, { useState } from 'react'; 
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import Register from './components/Register';
import Login from './components/Login';
import Cart from './components/Cart';
import Pizza from './components/Pizza'; 

import { carritoInicial } from './pizzas.js'; 

function App() {
  
  const [carrito, setCarrito] = useState(carritoInicial);

  const aumentarCantidad = (id) => {
    const nuevoCarrito = carrito.map((item) =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    );
    setCarrito(nuevoCarrito);
  };

  const disminuirCantidad = (id) => {
    let nuevoCarrito = carrito.map((item) => {
      if (item.id === id) {
        return { ...item, cantidad: item.cantidad - 1 };
      }
      return item;
    });
    nuevoCarrito = nuevoCarrito.filter((item) => item.cantidad > 0);
    setCarrito(nuevoCarrito);
  };

  const calcularTotal = () => {
    return carrito.reduce((total, item) => total + item.price * item.cantidad, 0);
  };

  const formatearPrecio = (valor) => valor.toLocaleString('es-CL');

  const totalCalculado = calcularTotal();

  return (
    // MODIFICACIÓN 1: Añadir d-flex flex-column min-vh-100 al div principal
    <div className="d-flex flex-column min-vh-100"> 
      
      <Navbar 
        total={totalCalculado} 
        formatearPrecio={formatearPrecio} 
      />

      {/* MODIFICACIÓN 2: Añadir flex-grow-1 a la etiqueta <main> */}
      <main className="flex-grow-1">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pizza/:id" element={<Pizza />} />
          
          <Route 
            path="/carrito" 
            element={
              <Cart 
                carrito={carrito}
                aumentarCantidad={aumentarCantidad}
                disminuirCantidad={disminuirCantidad}
                total={totalCalculado}
                formatearPrecio={formatearPrecio}
              />
            } 
          />
          
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path="*" element={<h1 className="text-center mt-5">404 - Página no encontrada</h1>} />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;