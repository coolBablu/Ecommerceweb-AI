type RequestOptions = RequestInit & {
  nextRevalidate?: number;
};

export async function httpClient<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { nextRevalidate, ...requestInit } = options;
  const externalApi = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
  const internalBase = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const baseUrl = externalApi || internalBase;
  const response = await fetch(`${baseUrl}${path}`, {
    ...requestInit,
    headers: {
      "Content-Type": "application/json",
      ...requestInit.headers,
    },
    next: nextRevalidate ? { revalidate: nextRevalidate } : undefined,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
