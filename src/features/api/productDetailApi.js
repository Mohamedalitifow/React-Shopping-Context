import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productDetailApi = createApi({
  reducerPath: 'productDetailApi',  
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    getProductDetailById: builder.query({
      query: (id) => `products/${id}`,
    }),
  }),
});

export const { useGetProductDetailByIdQuery} = productDetailApi;
