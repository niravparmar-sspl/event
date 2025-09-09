import { createAsyncThunk } from "@reduxjs/toolkit";
import { authService, LoginReq, LoginRes, MeRes } from "../../services/authService";
import { setTokens } from "./authSlice";
import { setTokens as setTokenMem } from "../../lib/tokens";

/** read tokens from localStorage into memory + redux */
export const hydrateFromStorage = createAsyncThunk(
  "auth/hydrate",
  async () => {
    const access = localStorage.getItem("access") || null;
    const refresh = localStorage.getItem("refresh") || null;
    setTokenMem({ accessToken: access, refreshToken: refresh });
    return { accessToken: access, refreshToken: refresh };
  }
);

export const loginUser = createAsyncThunk<LoginRes, LoginReq, { rejectValue: string }>(
  "auth/login",
  async (body, { dispatch, rejectWithValue }) => {
    try {
      const data = await authService.login(body);
      dispatch(setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken }));
      return data;
    } catch (e: any) {
      return rejectWithValue(e?.message ?? "Login failed");
    }
  }
);

export const fetchMe = createAsyncThunk<MeRes, void, { rejectValue: string }>(
  "auth/me",
  async (_, { rejectWithValue }) => {
    try {
      return await authService.me();
    } catch (e: any) {
      return rejectWithValue(e?.message ?? "Failed to load profile");
    }
  }
);
