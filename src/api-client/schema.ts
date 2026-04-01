import { EndpointDef } from "./types";

// Entidades do domínio
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface Order {
  id: string;
  userId: string;
  products: Array<{ productId: string; quantity: number }>;
  total: number;
  status: "pending" | "paid" | "shipped" | "delivered";
}

// Schema completo da API
export const apiSchema = {
  // Users
  getUser: {
    method: "GET",
    path: "/users/:id",
    output: {} as User,
    params: {} as { id: string },
  } satisfies EndpointDef,

  listUsers: {
    method: "GET",
    path: "/users",
    input: {} as { page?: number; limit?: number },
    output: {} as { data: User[]; total: number },
  } satisfies EndpointDef,

  createUser: {
    method: "POST",
    path: "/users",
    input: {} as { name: string; email: string; password: string },
    output: {} as User,
  } satisfies EndpointDef,

  updateUser: {
    method: "PATCH",
    path: "/users/:id",
    params: {} as { id: string },
    input: {} as { name?: string; email?: string },
    output: {} as User,
  } satisfies EndpointDef,

  deleteUser: {
    method: "DELETE",
    path: "/users/:id",
    params: {} as { id: string },
    output: {} as { success: boolean },
  } satisfies EndpointDef,

  // Products
  listProducts: {
    method: "GET",
    path: "/products",
    input: {} as { category?: string; minPrice?: number; maxPrice?: number },
    output: {} as { data: Product[]; total: number },
  } satisfies EndpointDef,

  getProduct: {
    method: "GET",
    path: "/products/:id",
    params: {} as { id: string },
    output: {} as Product,
  } satisfies EndpointDef,

  createProduct: {
    method: "POST",
    path: "/products",
    input: {} as { name: string; price: number; stock: number },
    output: {} as Product,
  } satisfies EndpointDef,

  updateProduct: {
    method: "PATCH",
    path: "/products/:id",
    params: {} as { id: string },
    input: {} as { name?: string; price?: number; stock?: number },
    output: {} as Product,
  } satisfies EndpointDef,

  // Orders
  createOrder: {
    method: "POST",
    path: "/orders",
    input: {} as {
      products: Array<{ productId: string; quantity: number }>;
    },
    output: {} as Order,
  } satisfies EndpointDef,

  getOrder: {
    method: "GET",
    path: "/orders/:id",
    params: {} as { id: string },
    output: {} as Order,
  } satisfies EndpointDef,

  listOrders: {
    method: "GET",
    path: "/orders",
    input: {} as { userId?: string; status?: string },
    output: {} as { data: Order[]; total: number },
  } satisfies EndpointDef,

  updateOrderStatus: {
    method: "PATCH",
    path: "/orders/:id",
    params: {} as { id: string },
    input: {} as { status: "pending" | "paid" | "shipped" | "delivered" },
    output: {} as Order,
  } satisfies EndpointDef,
} as const;

export type Schema = typeof apiSchema;
export type User = User;
export type Product = Product;
export type Order = Order;
