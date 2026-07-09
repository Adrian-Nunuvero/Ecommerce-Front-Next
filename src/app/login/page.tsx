"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { notifications } from "@mantine/notifications";
import { Container, Title, Text, TextInput, PasswordInput, Button, Paper, Stack, Center, Anchor } from "@mantine/core";
import { loginUser } from "../../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser(email, password);
      
      // Guardamos el token y los datos de usuario en localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      notifications.show ({
        title: "¡Ingreso Exitoso!",
        message: `¡Bienvenido, ${data.user.name}!`,
        color: "green",
      })

      // Redirigimos al catálogo y recargamos para actualizar el Navbar
      router.push("/products");
      router.refresh();
      window.location.reload();
    } catch (err: any) {
      notifications.show({
        title: "Error al ingresar",
        message: err.message || "Credenciales incorrectas.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="xs" py={80}>
      <Center style={{ minHeight: "60vh" }}>
        <Paper withBorder shadow="md" p={30} radius="md" style={{ width: "100%" }}>
          <Stack gap="xs" mb="lg" style={{ textAlign: "center" }}>
            <Title order={2} fw={800}>
              Iniciar Sesión
            </Title>
            <Text size="sm" c="dimmed">
              Ingresá tus credenciales para acceder al e-commerce
            </Text>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput
                label="Correo Electrónico"
                placeholder="ejemplo@correo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <PasswordInput
                label="Contraseña"
                placeholder="Tu contraseña"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button type="submit" fullWidth mt="md" loading={loading}>
                Ingresar
              </Button>
            </Stack>
          </form>

          <Text size="sm" mt="md" style={{ textAlign: "center" }}>
            ¿No tenés cuenta?{" "}
            <Anchor component={Link} href="/register" fw={700}>
              Registrate acá
            </Anchor>
          </Text>
        </Paper>
      </Center>
    </Container>
  );
}