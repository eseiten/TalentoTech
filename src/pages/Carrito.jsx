import { Link, useNavigate } from "react-router-dom";

export default function Carrito({
  itemsCarrito = [],
  setItemsCarrito,
  isAuthenticated,
}) {
  const navigate = useNavigate();

  const vaciarCarrito = () => {
    setItemsCarrito([]);
  };

  const eliminarDelCarrito = (id) => {
    setItemsCarrito(itemsCarrito.filter((item) => item.id !== id));
  };

  const cambiarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad === 0) {
      eliminarDelCarrito(id);
    } else {
      setItemsCarrito(
        itemsCarrito.map((item) =>
          item.id === id ? { ...item, cantidad: nuevaCantidad } : item
        )
      );
    }
  };

  const pagar = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { itemsCarrito } });
    } else {
      navigate("/pagar", { state: { itemsCarrito } });
    }
  };

  const total = itemsCarrito.reduce(
    (sum, item) => sum + Number(item.price) * item.cantidad,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Link to="/productos" className="text-blue-600 hover:text-blue-800">
            {" "}
            ← Seguir comprando{" "}
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Mi carrito de compras
        </h1>

        {itemsCarrito.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-6xl mb-4">
              <span className="text-2xl">🛒</span>
            </p>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Tu carrito está vacío
            </h2>
            <p className="text-gray-600 mb-6">
              Agrega productos para realizar tu compra
            </p>
            <Link
              to="/productos"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Ver productos
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {itemsCarrito.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md p-6 flex gap-6"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain bg-gray-100 rounded"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.category}
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-2">
                      ${item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() =>
                          cambiarCantidad(item.id, item.cantidad - 1)
                        }
                        className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-semibold">
                        {item.cantidad}
                      </span>
                      <button
                        onClick={() =>
                          cambiarCantidad(item.id, item.cantidad + 1)
                        }
                        className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                      <button
                        onClick={() => eliminarDelCarrito(item.id)}
                        className="ml-auto text-red-600 hover:text-red-800 text-sm font-semibold"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Resumen de compra
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Productos ({itemsCarrito.length})</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Envío</span>
                    <span className="text-green-600 font-semibold">Gratis</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={pagar}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-3"
                >
                  Finalizar compra
                </button>

                <button
                  onClick={vaciarCarrito}
                  className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
