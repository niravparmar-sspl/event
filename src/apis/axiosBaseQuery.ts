// src/apis/axiosBaseQuery.ts
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig } from 'axios';
import axiosInstance from '@/utils/axios';

type Args = {
  url: string;
  method?: AxiosRequestConfig['method'];
  params?: any;
  data?: any;
  headers?: any;
  responseType?: AxiosRequestConfig['responseType'];
};

export const axiosBaseQuery = (): BaseQueryFn<
  Args,
  unknown,
  { status?: number; data?: any; message?: string }
> => async ({ url, method = 'get', params, data, headers, responseType }) => {
  try {
    const res = await axiosInstance.request({ url, method, params, data, headers, responseType });
    return { data: res.data };
  } catch (e: any) {
    return {
      error: {
        status: e?.response?.status ?? 0,
        data: e?.response?.data,
        message: e?.message ?? 'Request failed',
      },
    };
  }
};
