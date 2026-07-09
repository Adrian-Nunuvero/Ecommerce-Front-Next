"use client";

import { SimpleGrid, Title } from "@mantine/core";
import ProductCard from "./ProductCard";
import { Product } from "../../lib/api";

interface CustomerCatalogProps {
  products: Product[];
  onBuy: (product: Product) => void;
}

export default function CustomerCatalog({ products, onBuy }: CustomerCatalogProps) {
  return (
    <div>
      <Title order={3} mb="md">
        Catálogo de Productos
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdmin={false}
            onBuy={onBuy}
          />
        ))}
      </SimpleGrid>
    </div>
  );
}