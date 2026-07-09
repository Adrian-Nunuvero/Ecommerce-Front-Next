"use client";

import { useEffect, useState } from "react";
import { Paper, Title, TextInput, Textarea, Group, NumberInput, Button, Stack } from "@mantine/core";
import { Product } from "../../lib/api";

interface ProductFormProps {
  editingProduct: Product | null;
  onSubmit: (payload: {
    name: string;
    description?: string;
    price: number;
    stock: number;
    imageUrl?: string;
  }) => void;
  onCancel: () => void;
}

export default function ProductForm({
  editingProduct,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string | number>("");
  const [stock, setStock] = useState<string | number>("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setDescription(editingProduct.description || "");
      setPrice(editingProduct.price);
      setStock(editingProduct.stock);
      setImageUrl(editingProduct.imageUrl || "");
    } else {
      resetForm();
    }
  }, [editingProduct]);

  const resetForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setImageUrl("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price === "" || stock === "") {
      alert("Por favor, completa los campos obligatorios");
      return;
    }

    onSubmit({
      name,
      description: description || undefined,
      price: typeof price === "number" ? price : parseFloat(price),
      stock: typeof stock === "number" ? stock : parseInt(stock),
      imageUrl: imageUrl || undefined,
    });
  };

  return (
    <Paper shadow="sm" radius="md" p="xl" withBorder style={{ height: "fit-content" }}>
      <Title order={3} mb="md">
        {editingProduct ? "Editar Producto" : "Nuevo Producto"}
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
              {editingProduct ? "Guardar" : "Crear Producto"}
            </Button>
            {editingProduct && (
              <Button type="button" variant="outline" color="gray" onClick={onCancel}>
                Cancelar
              </Button>
            )}
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}