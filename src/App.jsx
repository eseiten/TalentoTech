import React, { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Servicios from "./pages/Servicios";
import Login from "./pages/Login";
import Contacto from "./pages/Contacto";
import Carrito from "./pages/Carrito";
import RutaProtegida from "./pages/RutaProtegida";
import Pagar from "./pages/Pagar";
import CarritoSidebar from "./components/CarritoSidebar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem("usuario");
    return saved ? JSON.parse(saved) : { nombre: "", email: "" };
  });
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem("usuario");
    return saved ? JSON.parse(saved) : { nombre: "", email: "" };
  });

  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [itemsCarrito, setItemsCarrito] = useState([]);

  useEffect(() => {
    localStorage.setItem("isAuthenticated", isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }, [usuario]);

  const agregarAlCarrito = (producto) => {
    const existe = itemsCarrito.find((item) => item.id === producto.id);

    if (existe) {
      setItemsCarrito(
        itemsCarrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setItemsCarrito([...itemsCarrito, { ...producto, cantidad: 1 }]);
    }
    setCarritoAbierto(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
        usuario={usuario}
        setUsuario={setUsuario}
      />
      <CarritoSidebar
        carritoAbierto={carritoAbierto}
        setCarritoAbierto={setCarritoAbierto}
        itemsCarrito={itemsCarrito}
        setItemsCarrito={setItemsCarrito}
      />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/productos"
            element={<Productos agregarAlCarrito={agregarAlCarrito} />}
          />
          <Route
            path="/productos/:id"
            element={<ProductoDetalle agregarAlCarrito={agregarAlCarrito} />}
          />
          <Route path="/servicios" element={<Servicios />} />
          <Route
            path="/login"
            element={
              <Login
                setIsAuthenticated={setIsAuthenticated}
                setUsuario={setUsuario}
              />
            }
          />
          <Route path="/contacto" element={<Contacto />} />
          <Route
            path="/pagar"
            element={
              <RutaProtegida isAuthenticated={isAuthenticated}>
                <Pagar setItemsCarrito={setItemsCarrito} usuario={usuario} />
              </RutaProtegida>
            }
          />
          <Route
            path="/carrito"
            element={
              <Carrito
                itemsCarrito={itemsCarrito}
                setItemsCarrito={setItemsCarrito}
                isAuthenticated={isAuthenticated}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
