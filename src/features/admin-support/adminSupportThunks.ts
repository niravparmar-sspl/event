import { createAsyncThunk } from "@reduxjs/toolkit";
import { userService } from "../../services/userService";
import {User} from "../../services/userService"

export const fetchUsers = createAsyncThunk<User[], number | void, { rejectValue: string }>(
  "users/list",
  async (page = 1, { rejectWithValue }) => {
    try {
      return await userService.list(page as number);
    } catch (e: any) {
      return rejectWithValue(e?.message ?? "Failed to load users");
    }
  }
);