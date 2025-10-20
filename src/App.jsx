import { ProductGrid } from "./features/products/ProductGrid";
import { MainLayout } from "./layouts/MainLayout";

export function App() {
  return (
    <MainLayout>
      {/* Todo lo que pongas aquí será el "children" de MainLayout */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold mb-4">
          ¡Bienvenido a la Página Principal!
        </h2>
        <p className="text-gray-700">
          Este contenido se está renderizando dentro de nuestro MainLayout.
          Observa cómo el Header está arriba y el Footer se mantiene abajo.
        </p>
      </div>
      <ProductGrid />
    </MainLayout>
  );
}
