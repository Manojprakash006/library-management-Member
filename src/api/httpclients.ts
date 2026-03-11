import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

const commonConfig: AxiosRequestConfig = {
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
};

class httpclients {
  async get<T = unknown>(
    url: string,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> 
  {
    return axios.get<T>(url, 
      {
      ...commonConfig,
      params,
      ...config,
    });
  }

  async post<T = unknown>(
    url: string,
    data?: unknown,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> 
  {
    return axios.post<T>(url, data, {
      ...commonConfig,
      params,
      ...config,
    });
  }

  async put<T = unknown>(
    url: string,
    data?: unknown,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> 
  {
    return axios.put<T>(url, data, 
      {
      ...commonConfig,
      params,
      ...config,
    });
  }

  async patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> 
  {
    return axios.patch<T>(url, data, 
      {
      ...commonConfig,
      ...config,
    });
  }

  async delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> 
  {
    return axios.delete<T>(url, 
      {
      ...commonConfig,
      ...config,
    });
  }

  async uploadFile<T = unknown>(
    url: string,
    data: FormData,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>>
   {
    return axios.post<T>(url, data,
       {
      ...commonConfig,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      ...config,
    });
  }
}

export default new httpclients();
