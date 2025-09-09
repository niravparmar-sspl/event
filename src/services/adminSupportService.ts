import { http } from "../lib/api";
export type User = { id: number; name: string; email: string };

export const adminSupportService = {
  list: (page = 1) => http.get<User[]>("/users", { params: { page } }),
  detail: (id: number) => http.get<User>(`/users/${id}`),
  create: (body: Partial<User>) => http.post<User, Partial<User>>("/users", body),
  update: (id: number, body: Partial<User>) => http.put<User, Partial<User>>(`/users/${id}`, body),
  remove: (id: number) => http.delete<void>(`/users/${id}`),
};
