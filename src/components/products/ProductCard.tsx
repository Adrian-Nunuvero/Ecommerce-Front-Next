"use client";

import { Card, Image, Group, Text, Badge, Button, Stack } from "@mantine/core";
import { Product } from "../../lib/api";

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onEdit?: (product: Product) => void;
  onDelete?: (id: number) => void;
  onBuy?: (product: Product) => void;
}

export default function ProductCard({
  product,
  isAdmin,
  onEdit,
  onDelete,
  onBuy,
}: ProductCardProps) {
  return (
    <Card
      shadow="xs"
      padding="lg"
      radius="md"
      withBorder
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <Card.Section>
        <Image
          src={product.imageUrl || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"}
          height={160}
          alt={product.name}
          fallbackSrc="https://placehold.co/600x400?text=Sin+Imagen"
        />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={600} size="md">
          {product.name}
        </Text>
        <Badge color={product.stock > 0 ? "teal" : "red"} variant="light">
          {product.stock > 0 ? `${product.stock} disp.` : "Agotado"}
        </Badge>
      </Group>

      <Text size="sm" c="dimmed" lineClamp={2} style={{ flexGrow: 1 }}>
        {product.description || "Sin descripción disponible."}
      </Text>

      <Text size="lg" fw={800} c="blue" mt="md">
        ${product.price.toFixed(2)}
      </Text>

      <Stack
        gap="xs"
        mt="md"
        style={{
          borderTop: "1px solid var(--mantine-color-default-border)",
          paddingTop: "10px",
        }}
      >
        <Group justify="space-between" gap="xs">
          <Text size="10px" c="dimmed">
            ID: #{product.id}
          </Text>
          <Text
            size="9px"
            c="dimmed"
            style={{ wordBreak: "break-all", maxWidth: "130px" }}
            lineClamp={1}
          >
            UUID: {product.uuid}
          </Text>
        </Group>

        <Group gap="xs" grow>
          {isAdmin ? (
            <>
              <Button
                variant="light"
                color="blue"
                size="xs"
                onClick={() => onEdit?.(product)}
              >
                Editar
              </Button>
              <Button
                variant="light"
                color="red"
                size="xs"
                onClick={() => onDelete?.(product.id)}
              >
                Borrar
              </Button>
            </>
          ) : (
            <Button
              variant="filled"
              color="green"
              size="xs"
              disabled={product.stock <= 0}
              onClick={() => onBuy?.(product)}
            >
              {product.stock > 0 ? "Comprar" : "Sin Stock"}
            </Button>
          )}
        </Group>
      </Stack>
    </Card>
  );
}