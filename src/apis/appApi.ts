import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './axiosBaseQuery';

export const appApi = createApi({
  reducerPath: 'appApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Report'],
  keepUnusedDataFor: 60,
  refetchOnFocus: true,
  endpoints: () => ({}),
});
