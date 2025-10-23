import { Link } from "react-router-dom";

export default function CarritoSidebar({
  carritoAbierto,
  setCarritoAbierto,
  itemsCarrito = [],
  setItemsCarrito,
}) {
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

  const total = itemsCarrito.reduce(
    (sum, item) => sum + Number(item.price) * item.cantidad,
    0
  );

  return (
    <>
      <button
        onClick={() => setCarritoAbierto(true)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40 size-16"
      >
        <span className="text-2xl">🛒</span>
        {itemsCarrito.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
            {itemsCarrito.reduce((sum, item) => sum + item.cantidad, 0)}
          </span>
        )}
      </button>

      {carritoAbierto && (
        <div
          onClick={() => setCarritoAbierto(false)}
          className="fixed inset-0 bg-black/50 backdrop-opacity-50 z-40 transition-opacity"
        ></div>
      )}

      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          carritoAbierto ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Carrito de compras</h2>
          <button
            onClick={() => setCarritoAbierto(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto p-4">
            {itemsCarrito.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <p className="text-4xl mb-2">🛒</p>
                <p>Tu carrito se encuentra vacío</p>
              </div>
            ) : (
              <div className="space-y-4">
                {itemsCarrito.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b pb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-contain bg-gray-100 rounded"
                    />
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-lg font-bold text-gray-900 mt-1">
                        ${item.price}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            cambiarCantidad(item.id, item.cantidad - 1)
                          }
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          {" "}
                          -{" "}
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() =>
                            cambiarCantidad(item.id, item.cantidad + 1)
                          }
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          {" "}
                          +{" "}
                        </button>
                        <button
                          onClick={() => eliminarDelCarrito(item.id)}
                          className="ml-auto text-red-600 hover:text-red-800 text-sm"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {itemsCarrito.length > 0 && (
            <div className="absolute bottom-0 left-0 right-0 border-t p-4 space-y-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => vaciarCarrito()}
                  className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Vaciar carrito
                </button>
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  <Link to="/carrito" onClick={() => setCarritoAbierto(false)}>
                    Ir a pagar
                  </Link>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
