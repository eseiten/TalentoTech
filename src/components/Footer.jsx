import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">Vite Store</h3>
            <p className="text-gray-400 text-sm">
              La tienda online desarrollada con React para Talento Tech
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/">Inicio</Link>
              </li>
              <li>
                <Link to="/productos">Productos</Link>
              </li>
              <li>
                <Link to="/servicios">Servicios</Link>
              </li>
              <li>
                <Link to="/contacto">Contacto</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Contactanos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="mailto:contacto@vitestore.com">
                  Email: contacto@vitestore.com
                </a>
              </li>
              <li>Tel:+54 9 11 2233 4455</li>
              <li>Zárate, Buenos Aires, Argentina</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>Desarrollado por: Santiago Martín Albornoz</p>
        </div>
      </div>
    </footer>
  );
}
