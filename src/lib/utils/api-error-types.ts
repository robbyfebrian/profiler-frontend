export interface ApiError {
  // Error dari base response api
  message: string;
  error?: string;
  statusCode?: string;
  // Error dari zod validation
  errors?: Array<{
    path: string;
    message: string;
  }>;
}

// Error dari axios
export interface AxiosErrorType {
  response?: {
    data: ApiError;
    status: number;
  };
  code?: string;
  message?: string;
}

// Mengecek jika errornya bertype axiosError maka mengembalikan boolean
export const isAxiosError = (error: unknown): error is AxiosErrorType => {
  return Boolean(error && typeof error === 'object' && 'response' in error);
};
