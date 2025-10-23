import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import CarritoSidebar from "../components/CarritoSidebar";

export default function Productos({ agregarAlCarrito }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

/*   const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [itemsCarrito, setItemsCarrito] = useState([]); */

  /* const agregarAlCarrito = (producto) => {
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
  }; */

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((error) => {
        {
          console.error("Ha ocurrido un error:", error);
        }
        setError("Ocurrió un problema al cargar los productos");
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <Loader texto="Cargando productos..." />;
  }

  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Nuestros Productos
            </h1>
            <p className="mt-2 text-gray-600">
              Encuentra lo que necesitas en nuestra tienda
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productos.map((producto) => (
              <div>
                <Link
                  key={producto.id}
                  to={`/productos/${producto.id}`}
                  state={{ producto }}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="h-64 bg-gray-100 flex items-center justify-center p-4">
                    <img
                      src={producto.image}
                      alt={producto.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="p-4">
                    <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
                      {producto.category}
                    </p>

                    <h3 className="mt-2 text-sm font-semibold text-gray-900 line-clamp-2">
                      {producto.title}
                    </h3>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-2xl font-bold text-gray-900">
                        ${producto.price}
                      </p>
                    </div>
                  </div>
                </Link>
                <div className="px-4 pb-4">
                  <button
                    onClick={() => agregarAlCarrito(producto)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Añadir al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
