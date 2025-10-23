import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../components/Loader";

export default function ProductoDetalle({ agregarAlCarrito }) {
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProducto(data);
        setCargando(false);
      })
      .catch((error) => {
        {
          console.error("Ha ocurrido un error:", error);
        }
        setError("Ocurrió un problema al cargar el producto");
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return <Loader texto="Cargando producto..." />;
  }

  if (error) return <p>{error}</p>;

  if (!producto) {
    return (
      <div>
        <p>No se pudo cargar el producto</p>
        <Link to="/productos">Volver a Productos</Link>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-6">
            <Link to="/productos" className="text-blue-600 hover:text-blue-800">
              {" "}
              ← Volver{" "}
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8">
                <img
                  src={producto.image}
                  alt={producto.title}
                  className="max-w-full max-h-96.object-contain"
                />
              </div>

              <div className="flex flex-col">
                <p className="text-sm text-blue-600 font-semibold uppercase tracking-wide">
                  {producto.category}
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                  {producto.title}
                </h1>

                <div className="mt-4 flex items-center gap-2">
                  <div className="flex text-yellow-400 text-xl">
                    {"★".repeat(Math.round(producto.rating?.rate || 0))}
                    {"☆".repeat(5 - Math.round(producto.rating?.rate || 0))}
                  </div>
                  <span className="text-gray-600">
                    ({producto.rating?.count || 0} reseñas)
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-4xl font-bold text-gray-900">
                    ${producto.price}
                  </p>
                </div>

                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Descripción
                  </h2>
                  <p className="mt-2 text-gray-600 leading-relaxed">
                    {producto.description}
                  </p>
                </div>

                <div className="mt-auto pt-8">
                  <button
                    onClick={() => agregarAlCarrito(producto)}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
