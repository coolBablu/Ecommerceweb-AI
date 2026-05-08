type RequestOptions = RequestInit & {
  nextRevalidate?: number;
};

export async function httpClient<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { nextRevalidate, ...requestInit } = options;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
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
