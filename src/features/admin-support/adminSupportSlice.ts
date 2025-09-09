import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchUsers } from "./adminSupportThunks";
import type { User } from "../../services/userService";

type State = { items: User[]; status: "idle" | "loading" | "succeeded" | "failed"; error?: string };
const initialState: State = { items: [], status: "idle" };

const slice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchUsers.pending, (s) => { s.status = "loading"; s.error = undefined; });
    b.addCase(fetchUsers.fulfilled, (s, a: PayloadAction<User[]>) => { s.status = "succeeded"; s.items = a.payload; });
    b.addCase(fetchUsers.rejected, (s, a) => { s.status = "failed"; s.error = a.payload as string | undefined; });
  },
});

export default slice.reducer;
