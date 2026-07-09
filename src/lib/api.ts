const API_URL = 'http://localhost:4000/api';

export interface Product {
    id: number;
    uuid: string;
    name: string;
    description?: string;
    price: number;
    stock: number;
    imageUrl?: string;
    createdAt: string;
    updatedAt: string;
}

export interface AuthResponse {
  user: {
    id: number;
    email: string;
    name: string;
    role: 'USER' | 'ADMIN';
    balance: number;
  };
  token: string;
}

export type CreateProductInput = Omit<Product, 'id' | 'uuid' | 'createdAt' | 'updatedAt'>;
export type UpdateProductInput = Partial<CreateProductInput>;

// Auxiliar para obtener las cabeceras con el JWT adjunto de forma segura
function getHeaders(contentType: boolean = true): Record<string,string> {
  const headers: Record<string,string> = {};
  if (contentType) {
    headers['Content-Type'] = 'application/json';
  }
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
}

// 1.- LLamar a todos los productos
export async function getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_URL}/products`, {
        cache: 'no-store',
    });
    if (!res.ok) throw new Error('Error al obtener productos');
    return res.json();
}

// 2.- Obtener un producto por su ID
export async function getProductById(id: number): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Error al obtener producto');
    return res.json();
}

// 3.- Crear un nuevo producto
export async function createProduct(product: CreateProductInput): Promise<Product> {
    const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(product),
    });
    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error al crear producto');
    }
    return res.json();
}

// 4.- Actualizar un producto existente
export async function updateProduct(id: number, product: UpdateProductInput): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'PATCH',
        headers: getHeaders(true),
        body: JSON.stringify(product),
    });
    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error al actualizar producto');
    }
    return res.json();
}

// 5.- Borrar un producto por su ID
export async function deleteProduct(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: getHeaders(false),
    });
    if (!res.ok) throw new Error('Error al borrar el producto');
    return res.json();
}

// 6. Iniciar Sesión
export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Error al iniciar sesión');
  }
  return res.json();
}

// 7. Registrar Usuario
export async function registerUser(payload: any): Promise<any> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Error al registrarse');
  }
  return res.json();
}

// 8. Crear checkout de Compra con saldo demo (Pasarela de pagos)
export async function checkoutOrder(items: { productId: number; quantity: number }[]): Promise<any> {
  const res = await fetch(`${API_URL}/orders/checkout`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify({ items }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Error al procesar el pago');
  }
  return res.json();
}