# TypeScript Avançado: API Client Type-Safe

## Sobre o Projeto

Este é o **projeto final do curso TypeScript Avançado**, oferecido pela DestinoDev. É um API client inspirado no tRPC onde a forma das requisições e respostas é **inferida automaticamente** a partir de um schema definido em TypeScript, sem nenhum `any` ou casting manual.

## Descrição

O **API Client Type-Safe** demonstra as técnicas mais avançadas de TypeScript:

- 🔍 **Inferência Automática** — tipos de input, output e params deduzidos do schema
- 🏗️ **Conditional Types** — lógica no sistema de tipos para diferentes operações
- 📝 **Template Literal Types** — parâmetros de rota type-safe
- 🔄 **Mapped Types** — transformação dinâmica de tipos
- 🎯 **Discriminated Unions** — tratamento de erros tipado
- 📦 **Generics Complexos** — constraints e inferência avançada
- ⚙️ **Type Guards** — validação em tempo de compilação
- 🌐 **HTTP Methods** — GET, POST, PUT, PATCH, DELETE com tipos específicos

## Pré-requisitos

- **Node.js**: versão 16.x ou superior
- **npm**: versão 7.x ou superior
- Conhecimento avançado de TypeScript (generics, conditional types, mapped types)

## Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd ts-avancado-projeto-final
```

2. Instale as dependências:
```bash
npm install
```

## Como Usar

### Compilar TypeScript

```bash
# Compilar TypeScript
npm run build

# Validar tipos sem compilar (rápido)
npm run check

# Monitorar mudanças
npm run dev
```

## Estrutura do Projeto

```
ts-avancado-projeto-final/
├── src/
│   ├── api-client/
│   │   ├── types.ts         # Tipos de inferência (CallOptions, TypedClient)
│   │   ├── schema.ts        # Definição do schema da API
│   │   ├── client.ts        # Implementação do cliente HTTP
│   │   └── index.ts         # Exports públicos
│   ├── example-usage.ts     # Exemplos de uso
│   └── index.ts             # Índice principal
├── dist/                    # Código compilado (gerado)
├── package.json             # Configuração do projeto
├── tsconfig.json            # Configuração do TypeScript
├── .gitignore               # Arquivos ignorados
└── README.md                # Este arquivo
```

### Componentes Principais

#### api-client/types.ts

Define os tipos base do sistema:

- `HttpMethod` — Tipos dos métodos HTTP
- `EndpointDef<TMethod, TInput, TOutput, TParams>` — Definição de um endpoint
- `InferOutput<E>` — Extrai tipo de saída de um endpoint
- `InferInput<E>` — Extrai tipo de entrada de um endpoint
- `InferParams<E>` — Extrai parâmetros de rota
- `CallOptions<E>` — Opções de chamada (params, input, headers)
- `TypedClient<S>` — Cliente com métodos tipados para cada endpoint

#### api-client/schema.ts

Define todas as operações da API com seus tipos:

- `getUser` — GET /users/:id
- `listUsers` — GET /users
- `createUser` — POST /users
- `updateUser` — PATCH /users/:id
- `deleteUser` — DELETE /users/:id
- `listProducts` — GET /products
- `getProduct` — GET /products/:id
- `createProduct` — POST /products
- E mais...

Usa `satisfies EndpointDef` para validação em tempo de compilação.

#### api-client/client.ts

Implementa o cliente HTTP:

- `createClient<S>()` — Cria instância tipada do cliente
- `ApiError` — Classe de erro com tipo, status e detalhes
- `interpolatePath()` — Substitui parâmetros na rota
- Suporte a query strings para GET e body para POST/PATCH/PUT

#### api-client/index.ts

Exports públicos da biblioteca.

## Exemplo de Uso

### Criando o Cliente

```typescript
import { createClient } from "./api-client";
import { apiSchema } from "./api-client/schema";

const api = createClient(apiSchema, {
  baseUrl: "https://api.example.com",
  defaultHeaders: { Authorization: "Bearer token" },
  onError: (err) => console.error(`Erro ${err.status}: ${err.message}`),
});
```

### Utilizando com Type-Safety

```typescript
// GET /users/123 — TypeScript sabe que retorna User
const user = await api.getUser({ params: { id: "123" } });
console.log(user.name); // ✅ Sem erros

// POST /users — TypeScript valida o input
const newUser = await api.createUser({
  input: { name: "Ana", email: "ana@example.com", password: "123" },
});
console.log(newUser.id); // ✅ User criado

// GET /users?page=1&limit=10 — Query strings validadas
const page = await api.listUsers({ input: { page: 1, limit: 10 } });
console.log(page.data); // ✅ User[]

// PATCH /users/:id — Parâmetros obrigatórios
const updated = await api.updateUser({
  params: { id: "123" }, // ✅ obrigatório
  input: { name: "Ana Silva" },
});

// DELETE /users/:id
const deleted = await api.deleteUser({ params: { id: "123" } });
console.log(deleted.success); // ✅ boolean
```

### Tratamento de Erros Type-Safe

```typescript
try {
  await api.getUser({ params: { id: "inexistente" } });
} catch (error) {
  if (error instanceof ApiError) {
    console.log(`Status: ${error.status}`); // ✅ number
    console.log(`Código: ${error.code}`);   // ✅ string
    console.log(`Detalhes:`, error.details); // ✅ unknown
  }
}
```

## Conceitos Avançados Aplicados

### Conditional Types

```typescript
export type InferInput<E extends EndpointDef> =
  E["input"] extends undefined ? void : E["input"];
```

Se o endpoint não tem input, retorna `void`; caso contrário, retorna o tipo.

### Mapped Types

```typescript
export type TypedClient<S extends ApiSchema> = {
  [K in keyof S]: (options: CallOptions<S[K]>) => Promise<InferOutput<S[K]>>;
};
```

Cria um objeto com métodos para cada endpoint do schema.

### Template Literal Types

```typescript
// Parâmetros de rota como "/users/:id"
export type InferParams<E extends EndpointDef> =
  E["params"] extends undefined ? void : E["params"];
```

### Generics com Constraints

```typescript
export function createClient<S extends ApiSchema>(
  schema: S,
  config: ClientConfig,
): TypedClient<S>
```

`S extends ApiSchema` garante que apenas objetos válidos podem ser passados.

### Discriminated Unions

```typescript
export type ResultadoTipado<T, E = Error> =
  | ResultadoOk<T>
  | ResultadoErro<E>;
```

Tratamento seguro de sucesso/erro.

## Objetivos de Aprendizado Alcançados

Ao completar este projeto, você aprendeu:

✅ **Conditional Types Avançados** — tipos que dependem de condições
✅ **Type Inference** — TypeScript infere tipos complexos automaticamente
✅ **Mapped Types** — transformações dinâmicas de tipos de objetos
✅ **Template Literal Types** — tipos baseados em strings literais
✅ **Generics com Constraints** — `<T extends Base>`
✅ **Utility Types Nativos** — Pick, Omit, Partial, Record, ReturnType, Parameters
✅ **Type Guards** — funções `is` para refinamento de tipos
✅ **Overload Signatures** — múltiplas assinaturas para uma função
✅ **satisfies Keyword** — validação de tipos sem asserting
✅ **as const** — tipos imutáveis para valores literais

## Próximos Passos

Após dominar este curso:

### Aplicações Profissionais
- Integrar em projetos reais com Express, NestJS ou Fastify
- Publicar no npm como biblioteca reutilizável
- Adicionar testes com Jest e `@ts-expect-error`
- Configurar CI/CD com GitHub Actions

### Explorar Padrões Avançados
- **Factory Patterns** — criação dinâmica de tipos
- **Proxy Pattern** — interceptação tipada
- **Observer Pattern** — eventos type-safe (visto no curso intermediário)
- **Strategy Pattern** — estratégias polimórficas

### Frameworks Relacionados
- **tRPC** — RPC type-safe de verdade (inspiração deste projeto)
- **Zod** — schema validation com tipos derivados
- **Prisma** — ORM totalmente tipado
- **NestJS** — framework com TypeScript como primeira classe

## Erros Comuns e Soluções

### Erro: "Parâmetro de rota ':id' não fornecido"
```typescript
// ❌ Faltou params
await api.getUser({ params: { } }); // Erro em runtime

// ✅ Correto
await api.getUser({ params: { id: "123" } });
```

### Erro: "Tipo 'unknown' não é atribuível a 'string'"
```typescript
// ❌ input pode ser undefined mas tentou usar
const result = await api.listUsers({ input: { page: "abc" } }); // Erro TS

// ✅ Correto (page é number)
const result = await api.listUsers({ input: { page: 1 } });
```

## Recursos Úteis

- [TypeScript Handbook - Advanced Types](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [tRPC - inspiração real](https://trpc.io)
- [Type Challenges Advanced](https://github.com/type-challenges/type-challenges?tab=readme-ov-file#medium)

## Licença

MIT

## Autor

Criado como projeto educacional pela **DestinoDev** - Aprenda Desenvolvimento Web

---

**Parabéns por dominar TypeScript!** Você agora possui o ferramental completo de um desenvolvedor TypeScript sênior. O compilador é seu aliado, use-o para escrever código não apenas correto, mas impossível de usar incorretamente.
