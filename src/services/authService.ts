import { http } from "../lib/api";

export type LoginReq = { email: string; password: string };
export type LoginRes = { accessToken: string; refreshToken: string };
export type MeRes = { id: number; name: string; email: string };

export const authService = {
  login: (body: LoginReq) => http.post<LoginRes, LoginReq>("/auth/login", body),
  me: () => http.get<MeRes>("/auth/me"),
};
