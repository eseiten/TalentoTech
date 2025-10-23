import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Pagar({ usuario, setItemsCarrito }) {
  const location = useLocation();
  const navigate = useNavigate();

  const itemsCarrito = location.state?.itemsCarrito || [];
  const total = itemsCarrito.reduce(
    (suma, producto) => suma + Number(producto.price) * producto.cantidad,
    0
  );

  const comprar = () => {
    alert("Felicidades! Ha comprado con éxito");
    setItemsCarrito([]);
    navigate("/productos");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Finalizar Compra</h1>
          <p className="mt-2 text-gray-600">
            Hola {usuario.nombre}, revisa tu pedido antes de pagar
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Resumen del pedido
              </h2>

              <div className="space-y-4">
                {itemsCarrito.map((producto) => (
                  <div
                    key={producto.id}
                    className="flex gap-4 border-b pb-4 last:border-0"
                  >
                    <img
                      src={producto.image}
                      alt={producto.title}
                      className="w-20 h-20 object-contain bg-gray-100 rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {producto.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Cantidad: {producto.cantidad}
                      </p>
                      <p className="text-lg font-bold text-gray-900 mt-1">
                        ${producto.price}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Subtotal</p>
                      <p className="text-lg font-bold text-gray-900">
                        ${(producto.price * producto.cantidad).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Total a pagar
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="text-green-600 font-semibold">Gratis</span>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between text-2xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={comprar}
                className="w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors mb-3"
              >
                Comprar
              </button>

              <button
                onClick={() => navigate("/carrito")}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Volver al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
