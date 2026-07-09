"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container, Title, Text, TextInput, PasswordInput, Button, Paper, Stack, Center, Anchor, Select } from "@mantine/core";
import { registerUser } from "../../lib/api";
import { notifications } from "@mantine/notifications";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<string | null>("USER");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser({ name, email, password, role });
      notifications.show({
        title: "¡Registro Exitoso!",
        message: "Cuenta registrada con éxito. Ya podés iniciar sesión.",
        color: "green",
      });
      router.push("/login");
    } catch (err: any) {
      notifications.show({
        title: "Error al registrarse",
        message: err.message || "Ocurrió un error al crear la cuenta.",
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
              Crear Cuenta
            </Title>
            <Text size="sm" c="dimmed">
              Registrate gratis para empezar a comprar o vender
            </Text>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput
                label="Nombre"
                placeholder="Tu nombre completo"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <TextInput
                label="Correo Electrónico"
                placeholder="ejemplo@correo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <PasswordInput
                label="Contraseña"
                placeholder="Mínimo 6 caracteres"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Select
                label="Rol del Usuario"
                placeholder="Elegí tu rol"
                required
                data={[
                  { value: "USER", label: "Usuario Común (Solo ver catálogo)" },
                  { value: "ADMIN", label: "Administrador (CRUD Completo)" },
                ]}
                value={role}
                onChange={setRole}
              />

              <Button type="submit" fullWidth mt="md" loading={loading}>
                Registrarse
              </Button>
            </Stack>
          </form>

          <Text size="sm" mt="md" style={{ textAlign: "center" }}>
            ¿Ya tenés cuenta?{" "}
            <Anchor component={Link} href="/login" fw={700}>
              Iniciá sesión acá
            </Anchor>
          </Text>
        </Paper>
      </Center>
    </Container>
  );
}