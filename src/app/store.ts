import { configureStore } from '@reduxjs/toolkit';
import { appApi } from '@/apis/appApi';
import { setupListeners } from '@reduxjs/toolkit/query';

export const store = configureStore({
  reducer: {
    [appApi.reducerPath]: appApi.reducer,   // <-- add API reducer
    // ...other slices
  },
  middleware: (getDefault) =>
    getDefault().concat(appApi.middleware), // <-- add API middleware
});

setupListeners(store.dispatch); // optional, enables refetchOnFocus/reconnect

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
