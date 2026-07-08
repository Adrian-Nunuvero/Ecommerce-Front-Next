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
  };
  token: string;
}

export type CreateProductInput = Omit<Product, 'id' | 'uuid' | 'createdAt' | 'updatedAt'>;
export type UpdateProductInput = Partial<CreateProductInput>;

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
        headers: { 'Content-Type': 'application/json' },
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
        headers: { 'Content-Type': 'application/json'},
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