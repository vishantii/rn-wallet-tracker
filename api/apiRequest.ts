import axiosInstance from "./axiosInstance";
import { AxiosRequestConfig } from "axios";

type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

/**
 * Flexible API Request handler
 * @param method - HTTP method
 * @param url - endpoint
 * @param data - body or query params
 * @param config - optional axios config
 */
export async function apiRequest<T>(
  method: HttpMethod,
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> {
  try {
    const methodsWithBody: HttpMethod[] = ["post", "put", "patch"];
    const response = await axiosInstance.request<T>({
      method,
      url,
      ...(methodsWithBody.includes(method) ? { data } : { params: data }), // otomatis pindahkan ke params jika GET
      ...config,
    });
    return response.data;
  } catch (error: any) {
    // Enhanced error logging
    if (error.response) {
      // Server responded with error status
      console.error("❌ API ERROR - Server Response:", {
        status: error.response.status,
        data: error.response.data,
        url: error.config?.url,
      });
    } else if (error.request) {
      // Request was made but no response received
      console.error("❌ API ERROR - Network Error:", {
        message: "No response from server. Check if backend is running.",
        url: error.config?.url,
        baseURL: error.config?.baseURL,
      });
    } else {
      // Something else happened
      console.error("❌ API ERROR:", error.message);
    }
    throw error.response?.data || error;
  }
}
