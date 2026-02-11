export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    field?: string;
  };
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  uptime: number;
}
