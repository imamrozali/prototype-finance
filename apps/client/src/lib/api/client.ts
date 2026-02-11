/**
 * API Client - Centralized HTTP client with error handling
 * Base URL configured via environment variable
 */

import { ApiResponse, ApiError } from "@/src/types/accounts";

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

// Custom API Error class
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "APIError";
  }
}

// Request options interface
interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

// Build query string from params
function buildQueryString(
  params: Record<string, string | number | boolean | undefined>
): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

// Main request function
async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;

  // Build URL with query params
  const queryString = params ? buildQueryString(params) : "";
  const url = `${API_BASE_URL}${endpoint}${queryString}`;

  // Default headers
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((fetchOptions.headers as Record<string, string>) || {}),
  };

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    });

    // Parse JSON response
    let data: ApiResponse<T> | ApiError;
    try {
      data = await response.json();
    } catch {
      // If JSON parsing fails, create error from status
      if (!response.ok) {
        throw new APIError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status
        );
      }
      throw new APIError("Invalid JSON response", response.status);
    }

    // Handle error responses
    if (!response.ok || !data.success) {
      const errorData = data as ApiError;
      throw new APIError(
        errorData.error?.message || `HTTP ${response.status}`,
        response.status,
        errorData.error?.code,
        errorData.error?.details
      );
    }

    // Return data on success
    return (data as ApiResponse<T>).data;
  } catch (error) {
    // Re-throw APIError instances
    if (error instanceof APIError) {
      throw error;
    }

    // Wrap other errors
    if (error instanceof Error) {
      throw new APIError(error.message);
    }

    throw new APIError("Unknown error occurred");
  }
}

// HTTP method helpers
export const apiClient = {
  get: <T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>) =>
    request<T>(endpoint, { method: "GET", params }),

  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  patch: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  delete: <T>(endpoint: string) =>
    request<T>(endpoint, { method: "DELETE" }),
};

// Export individual methods for convenience
export const { get, post, patch, delete: del } = apiClient;

export default apiClient;
