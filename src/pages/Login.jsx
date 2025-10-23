import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login({ setIsAuthenticated, setUsuario }) {
  const navigate = useNavigate();
  const ubicacion = useLocation();

  const [formulario, setFormulario] = useState({ usuario: "", email: "" });

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (formulario.usuario && formulario.email) {
      setIsAuthenticated(true);
      setUsuario({ nombre: formulario.usuario, email: formulario.email });

      if (ubicacion.state?.itemsCarrito) {
        navigate("/pagar", {
          state: { itemsCarrito: ubicacion.state.itemsCarrito },
        });
      } else {
        navigate("/productos");
      }
    } else {
      alert("Por favor, complete todos los datos");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Iniciar sesión</h1>
          <p className="mt-2 text-gray-600">Bienvenido de vuelta</p>
        </div>

        <form onSubmit={manejarEnvio} className="space-y-6">
          <div>
            <label
              htmlFor="usuario"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Usuario
            </label>
            <input
              type="text"
              id="usuario"
              name="usuario"
              value={formulario.usuario}
              onChange={(e) =>
                setFormulario({ ...formulario, usuario: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
              required
            />
          </div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formulario.email}
            onChange={(e) =>
              setFormulario({ ...formulario, email: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Iniciar Sesión
          </button>
          <strong> </strong>
          <button
            type="button"
            className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            onClick={() => navigate("/productos")}
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}
