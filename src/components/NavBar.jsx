import React from "react";
import { Link } from "react-router-dom";
import CarritoSidebar from "./CarritoSidebar";

function NavBar({ isAuthenticated, setIsAuthenticated, setUsuario, usuario }) {
  const cerrarSesion = () => {
    setIsAuthenticated(false);
    setUsuario({ nombre: "", email: "" });
    localStorage.clear();
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center h-16">
          <div>
            <Link to="/" className="flex items-center">
              <img src="/vite.svg" alt="Vite Store" className="h-8" />
              <span className="text-xl font-bold text-gray-800">
                Vite Store
              </span>
            </Link>
          </div>
          <div className="flex space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/productos"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Productos
            </Link>
            <Link
              to="/servicios"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Servicios
            </Link>
            <Link
              to="/contacto"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contacto
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Hola, {usuario.nombre}</span>
                <button
                  onClick={cerrarSesion}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link to="/login">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Iniciar sesión
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
