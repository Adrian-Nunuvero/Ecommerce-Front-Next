"use client";

import { SimpleGrid, Title } from "@mantine/core";
import ProductForm from "./ProductForm";
import ProductCard from "./ProductCard";
import { Product } from "../../lib/api";

interface AdminDashboardProps {
  products: Product[];
  editingProduct: Product | null;
  onFormSubmit: (payload: any) => void;
  onEditInit: (product: Product) => void;
  onDelete: (id: number) => void;
  onCancelEdit: () => void;
}

export default function AdminDashboard({
  products,
  editingProduct,
  onFormSubmit,
  onEditInit,
  onDelete,
  onCancelEdit,
}: AdminDashboardProps) {
  return (
    <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg" style={{ alignItems: "start" }}>
      {/* Columna Formulario (1/3 de ancho) */}
      <ProductForm
        editingProduct={editingProduct}
        onSubmit={onFormSubmit}
        onCancel={onCancelEdit}
      />

      {/* Columna Listado (2/3 de ancho) */}
      <div style={{ gridColumn: "span 2" }}>
        <Title order={3} mb="md">
          Panel de Administración de Productos
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAdmin={true}
              onEdit={onEditInit}
              onDelete={onDelete}
            />
          ))}
        </SimpleGrid>
      </div>
    </SimpleGrid>
  );
}