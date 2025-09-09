import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { hydrateFromStorage, loginUser, fetchMe } from "./authThunks";
import { setTokens as setTokenMem, clearTokens as clearTokenMem } from "../../lib/tokens";

type Me = { id: number; name: string; email: string };
type State = {
  accessToken: string | null;
  refreshToken: string | null;
  user: Me | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: State = { accessToken: null, refreshToken: null, user: null, status: "idle" };

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<{ accessToken: string | null; refreshToken: string | null }>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      setTokenMem(action.payload);
      if (action.payload.accessToken) localStorage.setItem("access", action.payload.accessToken);
      if (action.payload.refreshToken) localStorage.setItem("refresh", action.payload.refreshToken);
    },
    logout(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      clearTokenMem();
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
    },
  },
  extraReducers: (b) => {
    b.addCase(hydrateFromStorage.fulfilled, (state, action) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    });
    b.addCase(loginUser.pending, (s) => { s.status = "loading"; s.error = undefined; });
    b.addCase(loginUser.fulfilled, (s, a) => { s.status = "succeeded"; s.accessToken = a.payload.accessToken; s.refreshToken = a.payload.refreshToken; });
    b.addCase(loginUser.rejected, (s, a) => { s.status = "failed"; s.error = a.payload as string | undefined; });
    b.addCase(fetchMe.pending, (s) => { s.status = "loading"; s.error = undefined; });
    b.addCase(fetchMe.fulfilled, (s, a) => { s.status = "succeeded"; s.user = a.payload; });
    b.addCase(fetchMe.rejected, (s, a) => { s.status = "failed"; s.error = a.payload as string | undefined; });
  },
});

export const { setTokens, logout } = slice.actions;
export default slice.reducer;
