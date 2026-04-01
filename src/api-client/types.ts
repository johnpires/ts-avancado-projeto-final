export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// Definição de um endpoint
export interface EndpointDef<
  TMethod extends HttpMethod = HttpMethod,
  TInput = unknown,
  TOutput = unknown,
  TParams extends Record<string, string> = Record<string, string>
> {
  method: TMethod;
  path: string; // ex: "/users/:id"
  input?: TInput;     // tipo do body/query
  output: TOutput;    // tipo da resposta
  params?: TParams;   // parâmetros de rota
}

// Um schema é um mapa de nome → EndpointDef
export type ApiSchema = Record<string, EndpointDef>;

// Extrair o tipo de output de um endpoint
export type InferOutput<E extends EndpointDef> = E["output"];

// Extrair o tipo de input de um endpoint
export type InferInput<E extends EndpointDef> =
  E["input"] extends undefined ? void : E["input"];

// Extrair os params de URL de um endpoint
export type InferParams<E extends EndpointDef> =
  E["params"] extends undefined ? void : E["params"];

// Opções de chamada para um endpoint específico
export type CallOptions<E extends EndpointDef> =
  InferParams<E> extends void
    ? InferInput<E> extends void
      ? { headers?: Record<string, string> }
      : { input: InferInput<E>; headers?: Record<string, string> }
    : InferInput<E> extends void
    ? { params: InferParams<E>; headers?: Record<string, string> }
    : { params: InferParams<E>; input: InferInput<E>; headers?: Record<string, string> };

// Cliente tipado — cada método retorna o output correto
export type TypedClient<S extends ApiSchema> = {
  [K in keyof S]: (options: CallOptions<S[K]>) => Promise<InferOutput<S[K]>>;
};
