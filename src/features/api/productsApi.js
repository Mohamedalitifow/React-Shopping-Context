import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => "products?limit=100",
    }),

    searchProducts: builder.query({
      query: (term) => `products/search?q=${term}`,
    }),
  }),
});

export const { useGetProductsQuery, useSearchProductsQuery } = productsApi;
