"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Title,
  Text,
  Paper,
  TextInput,
  NumberInput,
  Textarea,
  Button,
  SimpleGrid,
  Card,
  Image,
  Badge,
  Group,
  Stack,
  Loader,
  Alert
} from "@mantine/core";
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  Product
} from "../../lib/api";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Estados del Formulario (con tipos compatibles con Mantine)
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string | number>("");
  const [stock, setStock] = useState<string | number>("");
  const [imageUrl, setImageUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Cargar productos al inicio
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch (err: any) {
      setError(err.message || "Error al conectar con la API de NestJS");
    } finally {
      setLoading(false);
    }
  };

  // Crear o Actualizar Producto
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || price === "" || stock === "") {
      alert("Por favor, completa los campos obligatorios");
      return;
    }

    const payload = {
      name,
      description: description || undefined,
      price: typeof price === "number" ? price : parseFloat(price),
      stock: typeof stock === "number" ? stock : parseInt(stock),
      imageUrl: imageUrl || undefined,
    };

    try {
      if (editingId !== null) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }

      resetForm();
      fetchProducts();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    }
  };

  // Eliminar Producto
  const handleDelete = async (id: number) => {
    if (!confirm("¿De verdad querés eliminar este producto?")) return;

    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    }
  };

  // Cargar datos para editar
  const handleEditInit = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setDescription(product.description || "");
    setPrice(product.price);
    setStock(product.stock);
    setImageUrl(product.imageUrl || "");
  };

  // Limpiar Formulario
  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setImageUrl("");
  };

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        {/* Cabecera */}
        <div>
          <Title order={1} c="blue" fw={800}>
            DevCommerce
          </Title>
          <Text size="sm" c="dimmed">
            Consumiendo endpoints en puerto 4000 de forma reactiva
          </Text>
        </div>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg" style={{ alignItems: "start" }}>
          {/* Columna Formulario (1/3 del ancho) */}
          <Paper shadow="sm" radius="md" p="xl" withBorder style={{ height: "fit-content" }}>
            <Title order={3} mb="md">
              {editingId !== null ? "Editar Producto" : "Nuevo Producto"}
            </Title>
            
            <form onSubmit={handleSubmit}>
              <Stack gap="sm">
                <TextInput
                  label="Nombre del Producto"
                  placeholder="Ej: Teclado Mecánico"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <Textarea
                  label="Descripción"
                  placeholder="Detalles sobre el producto..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />

                <Group grow>
                  <NumberInput
                    label="Precio"
                    placeholder="0.00"
                    required
                    min={0}
                    decimalScale={2}
                    value={price}
                    onChange={(val) => setPrice(val)}
                  />

                  <NumberInput
                    label="Stock"
                    placeholder="0"
                    required
                    min={0}
                    allowDecimal={false}
                    value={stock}
                    onChange={(val) => setStock(val)}
                  />
                </Group>

                <TextInput
                  label="URL de la Imagen"
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />

                <Group gap="xs" mt="md">
                  <Button type="submit" color="blue" style={{ flexGrow: 1 }}>
                    {editingId !== null ? "Guardar" : "Crear Producto"}
                  </Button>
                  {editingId !== null && (
                    <Button type="button" variant="outline" color="gray" onClick={resetForm}>
                      Cancelar
                    </Button>
                  )}
                </Group>
              </Stack>
            </form>
          </Paper>

          {/* Columna Listado (2/3 del ancho) */}
          <div style={{ gridColumn: "span 2" }}>
            <Title order={3} mb="md">
              Productos Disponibles
            </Title>

            {loading && (
              <Group justify="center" py="xl">
                <Loader color="blue" />
                <Text size="sm" c="dimmed">Conectando con NestJS...</Text>
              </Group>
            )}

            {error && (
              <Alert title="Error de Conexión" color="red" mb="md">
                {error}
              </Alert>
            )}

            {!loading && products.length === 0 && (
              <Paper p="xl" withBorder style={{ textAlign: "center" }} radius="md">
                <Text c="dimmed">No hay productos en la base de datos.</Text>
              </Paper>
            )}

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {products.map((product) => (
                <Card key={product.id} shadow="xs" padding="lg" radius="md" withBorder style={{ display: "flex", flexDirection: "column" }}>
                  <Card.Section>
                    <Image
                      src={product.imageUrl || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"}
                      height={160}
                      alt={product.name}
                      fallbackSrc="https://placehold.co/600x400?text=Sin+Imagen"
                    />
                  </Card.Section>

                  <Group justify="space-between" mt="md" mb="xs">
                    <Text fw={600} size="md">{product.name}</Text>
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

                  <Stack gap="xs" mt="md" style={{ borderTop: "1px solid var(--mantine-color-default-border)", paddingTop: "10px" }}>
                    <Group justify="space-between" gap="xs">
                      <Text size="10px" c="dimmed">ID: #{product.id}</Text>
                      <Text size="9px" c="dimmed" style={{ wordBreak: "break-all", maxWidth: "130px" }} lineClamp={1}>
                        UUID: {product.uuid}
                      </Text>
                    </Group>

                    <Group gap="xs" grow>
                      <Button variant="light" color="blue" size="xs" onClick={() => handleEditInit(product)}>
                        Editar
                      </Button>
                      <Button variant="light" color="red" size="xs" onClick={() => handleDelete(product.id)}>
                        Borrar
                      </Button>
                    </Group>
                  </Stack>
                </Card>
              ))}
            </SimpleGrid>
          </div>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}