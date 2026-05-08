const normalizedBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ?? "";

export function buildApiUrl(path: string) {
  if (!normalizedBaseUrl) return path;
  return `${normalizedBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getApiHeaders(headers?: HeadersInit): HeadersInit {
  const browserToken =
    typeof window !== "undefined"
      ? window.localStorage.getItem("kiddynest_auth_token") ?? ""
      : "";
  if (browserToken) {
    return {
      ...(headers ?? {}),
      Authorization: `Bearer ${browserToken}`,
    };
  }

  const adminToken = process.env.NEXT_PUBLIC_BACKEND_ADMIN_TOKEN;
  if (!adminToken) return headers ?? {};
  return {
    ...(headers ?? {}),
    "x-admin-token": adminToken,
  };
}
