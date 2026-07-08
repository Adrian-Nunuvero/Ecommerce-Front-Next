"use client";

import Link from "next/link";
import { Container, Title, Text, Button, Group, Stack, Center } from "@mantine/core";

export default function Home() {
  return (
    <Container size="md" py={80}>
      <Center style={{ minHeight: "60vh" }}>
        <Stack align="center" gap="lg" style={{ textAlign: "center" }}>
          {/* Título Principal */}
          <Title order={1} size="48px" fw={900} c="blue">
            Bienvenidos a DevCommerce
          </Title>
          
          {/* Descripción */}
          <Text size="lg" c="dimmed" style={{ maxWidth: "600px" }}>
            Una plataforma de aprendizaje práctica diseñada para dominar el desarrollo fullstack consumiendo APIs con Next.js en el frontend y NestJS en el backend.
          </Text>

          {/* Botones de Llamado a la Acción (CTA) */}
          <Group gap="md" mt="xl">
            <Button size="lg" component={Link} href="/products">
              Ver Panel de Productos
            </Button>
            <Button size="lg" variant="outline" color="blue" component={Link} href="/login">
              Iniciar Sesión
            </Button>
          </Group>
        </Stack>
      </Center>
    </Container>
  );
}