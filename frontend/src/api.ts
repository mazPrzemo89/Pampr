export const API_URL =
  (import.meta.env.VITE_API_URL as string) || "http://localhost:8080";
export const BUSINESS_ID = (import.meta.env.VITE_BUSINESS_ID as string) || "";

export function adminHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    "x-role": "admin",
    "x-admin-id": localStorage.getItem("adminId") ?? "",
  };
}

export function staffHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    "x-role": "staff",
    "x-staff-id": localStorage.getItem("staffId") ?? "",
  };
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    const body = await response
      .json()
      .catch(() => ({ message: "Request failed" }));
    throw new Response(
      JSON.stringify({
        message: (body as { message?: string }).message ?? "Request failed",
      }),
      {
        status: response.status,
      },
    );
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function getAdminBusinessId(): string {
  return localStorage.getItem("adminBusinessId") ?? "";
}

export function getStaffBusinessId(): string {
  return localStorage.getItem("staffBusinessId") ?? "";
}

export function getSelectedBusinessId(): string {
  return localStorage.getItem("selectedBusinessId") ?? "";
}

export function setSelectedBusinessId(businessId: string): void {
  localStorage.setItem("selectedBusinessId", businessId);
}

export function clearSelectedBusinessId(): void {
  localStorage.removeItem("selectedBusinessId");
}

export function getBusinesses<T>(): Promise<T> {
  return apiFetch<T>("/user/business");
}
