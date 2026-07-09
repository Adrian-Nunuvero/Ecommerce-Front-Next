"use client";

import { useEffect, useState } from "react";
import { Container, Title, Text, Stack, Loader, Alert, Paper } from "@mantine/core";
import { notifications } from "@mantine/notifications"; // Importamos notificaciones estéticas
import { getProducts, createProduct, deleteProduct, updateProduct, checkoutOrder, Product } from "../../lib/api";
import AdminDashboard from "../../components/products/AdminDashboard";
import CustomerCatalog from "../../components/products/CustomerCatalog";
import CartDrawer from "../../components/cart/CartDrawer";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Estados del Carrito
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpened, setCartOpened] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    // Cargar rol de usuario
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setIsAdmin(user.role === "ADMIN");
      } catch (e) {
        setIsAdmin(false);
      }
    }

    // Cargar carrito guardado en localStorage
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }

    fetchProducts();

    // Escuchar el evento de apertura del carrito desde el Navbar
    const handleOpenCartEvent = () => setCartOpened(true);
    window.addEventListener("open-cart", handleOpenCartEvent);

    return () => {
      window.removeEventListener("open-cart", handleOpenCartEvent);
    };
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

  // Función común para disparar el evento de actualización del carrito
  const updateCartState = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const handleAddToCart = (product: Product) => {
    // Si no está logueado, redirigir
    const token = localStorage.getItem("token");
    if (!token) {
      notifications.show({
        title: "Iniciá sesión",
        message: "Tenés que estar logueado para añadir cosas al carrito.",
        color: "yellow",
      });
      window.location.href = "/login";
      return;
    }

    const existingIndex = cartItems.findIndex((item) => item.product.id === product.id);
    let newCart = [...cartItems];

    if (existingIndex > -1) {
      const newQuantity = newCart[existingIndex].quantity + 1;
      if (newQuantity > product.stock) {
        notifications.show({
          title: "Límite alcanzado",
          message: `Solo quedan ${product.stock} unidades de este producto en la tienda.`,
          color: "red",
        });
        return;
      }
      newCart[existingIndex].quantity = newQuantity;
    } else {
      newCart.push({ product, quantity: 1 });
    }

    updateCartState(newCart);

    notifications.show({
      title: "Producto agregado",
      message: `"${product.name}" se agregó al carrito correctamente.`,
      color: "green",
    });
  };

  const handleUpdateCartQuantity = (productId: number, quantity: number) => {
    const updated = cartItems.map((item) => {
      if (item.product.id === productId) {
        // Asegurar límites del stock
        const finalQuantity = Math.min(Math.max(1, quantity), item.product.stock);
        return { ...item, quantity: finalQuantity };
      }
      return item;
    });
    updateCartState(updated);
  };

  const handleRemoveCartItem = (productId: number) => {
    const filtered = cartItems.filter((item) => item.product.id !== productId);
    updateCartState(filtered);
    notifications.show({
      title: "Eliminado",
      message: "El producto fue removido del carrito.",
      color: "blue",
    });
  };

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (!token || !userStr) {
      notifications.show({
        title: "Sesión requerida",
        message: "Tenés que estar logueado para pagar.",
        color: "yellow",
      });
      setCartOpened(false);
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(userStr);
    const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    if (user.balance < total) {
      notifications.show({
        title: "Saldo demo insuficiente",
        message: `Tu saldo es $${user.balance.toFixed(2)}, pero la orden cuesta $${total.toFixed(2)}.`,
        color: "red",
      });
      return;
    }

    try {
      setCheckoutLoading(true);
      const payload = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));

      const res = await checkoutOrder(payload);

      // Limpiar el carrito en local
      updateCartState([]);
      setCartOpened(false);

      // Guardar el saldo actualizado en el usuario de localStorage
      const updatedUser = { ...user, balance: res.newBalance };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("user-updated"));

      notifications.show({
        title: "¡Compra exitosa!",
        message: `Se descontaron $${total.toFixed(2)} de tu saldo demo.`,
        color: "green",
      });

      // Recargar catálogo para actualizar los stocks en tiempo real
      fetchProducts();
    } catch (err: any) {
      notifications.show({
        title: "Error en el pago",
        message: err.message || "No se pudo completar el pago con dinero demo.",
        color: "red",
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleFormSubmit = async (payload: any) => {
    try {
      if (editingProduct !== null) {
        await updateProduct(editingProduct.id, payload);
        notifications.show({
          title: "Producto editado",
          message: "Los cambios se guardaron correctamente.",
          color: "green",
        });
      } else {
        await createProduct(payload);
        notifications.show({
          title: "Producto creado",
          message: "El producto se añadió al catálogo público.",
          color: "green",
        });
      }
      setEditingProduct(null);
      fetchProducts();
    } catch (err: any) {
      notifications.show({
        title: "Error al guardar",
        message: err.message || "Error al conectar con el servidor.",
        color: "red",
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿De verdad querés eliminar este producto?")) return;
    try {
      await deleteProduct(id);
      notifications.show({
        title: "Producto eliminado",
        message: "El producto se borró de la tienda.",
        color: "blue",
      });
      fetchProducts();
    } catch (err: any) {
      notifications.show({
        title: "Error al eliminar",
        message: err.message || "No se pudo borrar el producto.",
        color: "red",
      });
    }
  };

  return (
    <Container size="lg" py="xl">
      <Stack gap="xl">
        <div>
          <Title order={1} c="blue" fw={800}>
            DevCommerce
          </Title>
          <Text size="sm" c="dimmed">
            {isAdmin ? "Panel de Gestión Administrativa" : "Explorá nuestro catálogo de productos"}
          </Text>
        </div>

        {loading && (
          <Paper p="xl" withBorder style={{ textAlign: "center" }} radius="md">
            <Loader color="blue" />
            <Text size="sm" c="dimmed" mt="xs">Cargando productos...</Text>
          </Paper>
        )}

        {error && (
          <Alert title="Error de Conexión" color="red">
            {error}
          </Alert>
        )}

        {!loading && !error && products.length === 0 && (
          <Paper p="xl" withBorder style={{ textAlign: "center" }} radius="md">
            <Text c="dimmed">No hay productos disponibles en el catálogo.</Text>
          </Paper>
        )}

        {!loading && !error && products.length > 0 && (
          isAdmin ? (
            <AdminDashboard
              products={products}
              editingProduct={editingProduct}
              onFormSubmit={handleFormSubmit}
              onEditInit={setEditingProduct}
              onDelete={handleDelete}
              onCancelEdit={() => setEditingProduct(null)}
            />
          ) : (
            <CustomerCatalog
              products={products}
              onBuy={handleAddToCart}
            />
          )
        )}
      </Stack>

      <CartDrawer
        opened={cartOpened}
        onClose={() => setCartOpened(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
        loading={checkoutLoading}
      />
    </Container>
  );
}