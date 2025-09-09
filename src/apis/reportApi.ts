import { appApi } from './appApi';

export type ListArgs = {
  url: string;                       // '/POC/GetGPSTrackerData' or full URL
  page?: number;                     // server-driven
  limit?: number;                    // page size
  sort?: string;                     // '-createdAt', etc.
  filters?: Record<string, any>;     // map from your FilterConfig
};

export type ListResponse<T> = { items: T[]; total: number };

export const reportApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    getReportList: build.query<ListResponse<any>, ListArgs>({
      query: ({ url, page = 1, limit = 25, sort, filters = {} }) => ({
        url,
        method: 'get',
        params: { page, limit, sort, ...filters }, // server-side pagination + filters
      }),
      // backend shape: { data: [...], total? }
      transformResponse: (raw: any): ListResponse<any> => {
        const items = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
        const total = Number(raw?.total ?? raw?.count ?? items.length);
        return { items, total };
      },
      providesTags: (_res, _err, arg) => [{ type: 'Report', id: JSON.stringify(arg) }],
    }),

    // optional: generic exporter
    exportReport: build.mutation<Blob, { url: string; params?: Record<string, any>; accept?: string }>({
      query: ({ url, params = {}, accept = 'text/csv' }) => ({
        url,
        method: 'get',
        params,
        responseType: 'blob',
        headers: { Accept: accept },
      }),
    }),
  }),
});

export const { useGetReportListQuery, useExportReportMutation } = reportApi;
