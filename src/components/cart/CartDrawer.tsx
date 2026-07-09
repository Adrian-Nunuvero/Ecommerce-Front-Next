"use client";

import { Drawer, Stack, Group, Image, Text, Button, ActionIcon, Divider, Paper } from "@mantine/core";
import { Product } from "../../lib/api";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  opened: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
  loading: boolean;
}

export default function CartDrawer({
  opened,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  loading,
}: CartDrawerProps) {
  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title={<Text fw={700} size="lg">Carrito de Compras</Text>}
      position="right"
      size="md"
    >
      <Stack justify="space-between" style={{ height: "calc(100vh - 80px)" }}>
        <Stack style={{ overflowY: "auto", flexGrow: 1 }} gap="md">
          {items.length === 0 ? (
            <Text c="dimmed" style={{ textAlign: "center" }} py="xl">
              Tu carrito está vacío.
            </Text>
          ) : (
            items.map((item) => (
              <Paper key={item.product.id} p="sm" withBorder radius="md">
                <Group justify="space-between" align="center" wrap="nowrap">
                  <Image
                    src={item.product.imageUrl || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100"}
                    width={60}
                    height={60}
                    radius="sm"
                    alt={item.product.name}
                    fallbackSrc="https://placehold.co/100x100?text=Producto"
                  />
                  <Stack gap={0} style={{ flexGrow: 1, minWidth: 0 }} px="xs">
                    <Text fw={600} size="sm" lineClamp={1}>
                      {item.product.name}
                    </Text>
                    <Text size="xs" c="dimmed">
                      ${item.product.price.toFixed(2)} c/u
                    </Text>
                    <Text size="sm" fw={700} c="blue">
                      Subtotal: ${(item.product.price * item.quantity).toFixed(2)}
                    </Text>
                  </Stack>

                  <Group gap={5} wrap="nowrap">
                    <Button
                      variant="subtle"
                      size="compact-xs"
                      color="gray"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </Button>
                    <Text size="sm" fw={600} w={20} style={{ textAlign: "center" }}>
                      {item.quantity}
                    </Text>
                    <Button
                      variant="subtle"
                      size="compact-xs"
                      color="gray"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                    >
                      +
                    </Button>
                  </Group>

                  <ActionIcon
                    variant="light"
                    color="red"
                    onClick={() => onRemoveItem(item.product.id)}
                    title="Eliminar del carrito"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"/>
                      <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3h11V2h-11v1Z"/>
                    </svg>
                  </ActionIcon>
                </Group>
              </Paper>
            ))
          )}
        </Stack>

        {items.length > 0 && (
          <Stack gap="xs">
            <Divider />
            <Group justify="space-between">
              <Text fw={700} size="md">Total:</Text>
              <Text fw={800} size="xl" c="blue">
                ${total.toFixed(2)}
              </Text>
            </Group>
            <Button
              size="md"
              color="green"
              fullWidth
              onClick={onCheckout}
              loading={loading}
            >
              Pagar con Dinero Demo
            </Button>
          </Stack>
        )}
      </Stack>
    </Drawer>
  );
}