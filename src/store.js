import { configureStore } from "@reduxjs/toolkit";
import {productDetailApi} from '../src/features/api/productDetailApi';
import {productsApi} from '../src/features/api/productsApi'

export const store = configureStore({
  reducer: {
    [productDetailApi.reducerPath]: productDetailApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productDetailApi.middleware,
      productsApi.middleware
    ),
});
