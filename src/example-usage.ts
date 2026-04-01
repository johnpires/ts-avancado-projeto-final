import { createClient, ApiError } from "./api-client";
import { apiSchema } from "./api-client/schema";

// Criar instância do cliente
const api = createClient(apiSchema, {
  baseUrl: "https://api.example.com",
  defaultHeaders: { Authorization: "Bearer token123" },
  onError: (err) => console.error(`API Error ${err.status}:`, err.message),
});

// Tudo inferido — sem nenhum tipo manual!

async function exemplos() {
  try {
    // GET /users/abc123
    const user = await api.getUser({ params: { id: "abc123" } });
    console.log(user.name); // ✅ user é tipado como User

    // POST /users
    const newUser = await api.createUser({
      input: { name: "Maria", email: "maria@email.com", password: "senha123" },
    });
    console.log(newUser.id); // ✅ newUser é User

    // GET /users?page=1&limit=10
    const users = await api.listUsers({ input: { page: 1, limit: 10 } });
    console.log(users.data.length); // ✅ users.data é User[]

    // PATCH /users/:id
    const updated = await api.updateUser({
      params: { id: newUser.id },
      input: { name: "Maria Silva" },
    });
    console.log(updated.name); // ✅ "Maria Silva"

    // POST /orders
    const order = await api.createOrder({
      input: { products: [{ productId: "prod1", quantity: 2 }] },
    });
    console.log(order.total); // ✅ order é Order

    // Tratamento de erros
    try {
      await api.getUser({ params: { id: "inexistente" } });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        console.log("Usuário não encontrado");
      }
    }

    // GET /products com filtros
    const products = await api.listProducts({
      input: { category: "eletrônicos", minPrice: 100 },
    });
    console.log(`${products.data.length} produtos encontrados`);

    // GET /orders/:id
    const orderDetails = await api.getOrder({ params: { id: order.id } });
    console.log(`Pedido ${orderDetails.id}: ${orderDetails.status}`);

    // PATCH /orders/:id
    const updatedOrder = await api.updateOrderStatus({
      params: { id: order.id },
      input: { status: "paid" },
    });
    console.log(`Pedido atualizado: ${updatedOrder.status}`);

  } catch (error) {
    console.error("Erro na execução:", error);
  }
}

// Descomentar para executar exemplos
// exemplos();

export { api };
