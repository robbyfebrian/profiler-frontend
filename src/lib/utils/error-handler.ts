import type { ApiError, AxiosErrorType } from './api-error-types';

export const handleApiError = (errorData: ApiError): string => {
  if (errorData.errors && Array.isArray(errorData.errors)) {
    // Jika error jadi zod, kita restructure menjadi 1 line (awalnya berisi error: path, message)
    const validationMessages = errorData.errors
      .map((error) => error.message)
      .join(', ');
    return validationMessages;
  }

  // Handle General error message
  return errorData.message || 'Terjadi kesalahan. Silahkan coba lagi.';
};

export const parseApiError = async (response: Response): Promise<string> => {
  try {
    const errorData: ApiError = await response.json();
    return handleApiError(errorData);
  } catch {
    return response.statusText || 'Terjadi kesalahan. Silahkan coba lagi.';
  }
};

export const handleAxiosError = (error: AxiosErrorType): string => {
  // Handle axios error response
  if (error.response?.data) {
    const errorData: ApiError = error.response.data;
    return handleApiError(errorData);
  }

  // Handle timeout & network error
  if (error.code === 'ECONNABORTED') {
    return 'Request timeout. Silahkan coba lagi';
  }

  // Handle network error
  if (error.message === 'Network Error') {
    return 'Tidak dapat terhubung ke server. Silahkan cek koneksi internet anda';
  }

  // Fallback
  return error.message || 'Terjadi kesalahan. Silahkan coba lagi.';
};
