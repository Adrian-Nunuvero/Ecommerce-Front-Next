"use client";

import Link from "next/link";
import { Container, Group, Button, Title, Paper } from "@mantine/core";

export default function Navbar() {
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
          {/* Título de la tienda que nos lleva al inicio */}
          <Link href="/" style={{textDecoration:"none"}}>
          <Title order={3} c="blue" style={{ cursor: "pointer" }}> 
            DevCommerce
          </Title>
          </Link>

          {/* Enlaces de Navegación */}
          <Group gap="md">
            <Button variant="subtle" component={Link} href="/">
              Inicio
            </Button>
            <Button variant="subtle" component={Link} href="/products">
              Productos
            </Button>
            <Button variant="outline" color="blue" component={Link} href="/login">
              Ingresar
            </Button>
            <Button variant="filled" color="blue" component={Link} href="/register">
              Registrarse
            </Button>
          </Group>
        </Group>
      </Container>
    </Paper>
  );
}