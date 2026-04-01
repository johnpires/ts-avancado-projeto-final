import { ApiSchema, TypedClient, CallOptions } from "./types";

interface ClientConfig {
  baseUrl: string;
  defaultHeaders?: Record<string, string>;
  onError?: (error: ApiError) => void;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function interpolatePath(path: string, params?: Record<string, string>): string {
  if (!params) return path;
  return path.replace(/:([a-zA-Z]+)/g, (_, key) => {
    const value = params[key];
    if (!value) throw new Error(`Parâmetro de rota ':${key}' não fornecido`);
    return encodeURIComponent(value);
  });
}

export function createClient<S extends ApiSchema>(
  schema: S,
  config: ClientConfig,
): TypedClient<S> {
  const client = {} as TypedClient<S>;

  for (const [name, endpoint] of Object.entries(schema)) {
    (client as any)[name] = async (options: CallOptions<any>) => {
      const { params, input, headers } = options as any;

      const path = interpolatePath(endpoint.path, params);
      const isGetOrDelete = ["GET", "DELETE"].includes(endpoint.method);

      // Query string para GET, body para POST/PUT/PATCH
      const url = new URL(config.baseUrl + path);
      if (isGetOrDelete && input) {
        Object.entries(input).forEach(([k, v]) => {
          if (v !== undefined) url.searchParams.set(k, String(v));
        });
      }

      const response = await fetch(url.toString(), {
        method: endpoint.method,
        headers: {
          "Content-Type": "application/json",
          ...config.defaultHeaders,
          ...headers,
        },
        body: !isGetOrDelete && input ? JSON.stringify(input) : undefined,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const error = new ApiError(
          response.status,
          data.code || "UNKNOWN_ERROR",
          data.message || `Request failed with status ${response.status}`,
          data.details,
        );
        config.onError?.(error);
        throw error;
      }

      return data;
    };
  }

  return client;
}

type Interceptor = (config: RequestInit & { url: string }) => RequestInit & { url: string };

export function createClientWithInterceptors<S extends ApiSchema>(
  schema: S,
  config: ClientConfig & { interceptors?: Interceptor[] },
): TypedClient<S> {
  return createClient(schema, {
    ...config,
  });
}

// Exemplo de interceptor de autenticação
export const authInterceptor = (token: string): Interceptor => (config) => {
  return {
    ...config,
    headers: { ...((config.headers as Record<string, string>) || {}), Authorization: `Bearer ${token}` },
  };
};
