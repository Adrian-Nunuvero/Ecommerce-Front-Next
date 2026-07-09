"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Group, Button, Title, Paper, Text, Badge } from "@mantine/core";

export default function Navbar() {
  const [user, setUser] = useState<{ name: string; role: string; balance: number } | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const syncUserAndCart = () => {
    // 1. Sincronizar info de usuario
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        setUser(null);
      }
    } else {
      setUser(null);
    }

    // 2. Calcular la cantidad de productos en el carrito
    const cartStr = localStorage.getItem("cart");
    if (cartStr) {
      try {
        const cart = JSON.parse(cartStr);
        const count = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
        setCartCount(count);
      } catch (e) {
        setCartCount(0);
      }
    } else {
      setCartCount(0);
    }
  };

  useEffect(() => {
    syncUserAndCart();

    // Escuchar eventos para actualizar la UI sin recargar la página
    window.addEventListener("user-updated", syncUserAndCart);
    window.addEventListener("cart-updated", syncUserAndCart);
    window.addEventListener("storage", syncUserAndCart);

    return () => {
      window.removeEventListener("user-updated", syncUserAndCart);
      window.removeEventListener("cart-updated", syncUserAndCart);
      window.removeEventListener("storage", syncUserAndCart);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    
    // Notificar la desconexión
    window.dispatchEvent(new Event("user-updated"));
    window.dispatchEvent(new Event("cart-updated"));
    window.location.href = "/";
  };

  const handleOpenCart = () => {
    window.dispatchEvent(new Event("open-cart")); // Abre el Drawer del carrito en page.tsx
  };

  return (
    <Paper 
      shadow="xs" 
      radius={0} 
      p="md" 
      withBorder 
      style={{ borderTop: "none", borderLeft: "none", borderRight: "none" }}
    >
      <Container size="lg">
        <Group justify="space-between">
          <Link href="/" style={{ textDecoration: "none" }}>
            <Title order={3} c="blue" style={{ cursor: "pointer" }}> 
              DevCommerce
            </Title>
          </Link>

          <Group gap="md">
            <Button variant="subtle" component={Link} href="/">
              Inicio
            </Button>
            <Button variant="subtle" component={Link} href="/products">
              Productos
            </Button>

            {/* Mostrar botón de carrito solo a clientes logueados */}
            {user && user.role === "USER" && (
              <Button variant="light" color="green" onClick={handleOpenCart} style={{ position: "relative" }}>
                🛒 Carrito
                {cartCount > 0 && (
                  <Badge color="red" size="xs" circle style={{ position: "absolute", top: -8, right: -8 }}>
                    {cartCount}
                  </Badge>
                )}
              </Button>
            )}

            {user ? (
              <Group gap="sm">
                <Text size="sm" fw={500} c="dimmed">
                  Saldo: <strong style={{ color: "var(--mantine-color-teal-text)" }}>${user.balance.toFixed(2)}</strong>
                </Text>
                <Text size="sm" fw={500} c="dimmed">
                  | Hola, <strong style={{ color: "var(--mantine-color-blue-text)" }}>{user.name}</strong> ({user.role})
                </Text>
                <Button variant="outline" color="red" size="sm" onClick={handleLogout}>
                  Cerrar Sesión
                </Button>
              </Group>
            ) : (
              <>
                <Button variant="outline" color="blue" size="sm" component={Link} href="/login">
                  Ingresar
                </Button>
                <Button variant="filled" color="blue" size="sm" component={Link} href="/register">
                  Registrarse
                </Button>
              </>
            )}
          </Group>
        </Group>
      </Container>
    </Paper>
  );
}