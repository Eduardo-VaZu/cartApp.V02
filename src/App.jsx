import { ProductGrid } from "./features/products/ProductGrid";
import { MainLayout } from "./layouts/MainLayout";

export function App() {
  return (
    <MainLayout>
      <ProductGrid />
    </MainLayout>
  );
}
