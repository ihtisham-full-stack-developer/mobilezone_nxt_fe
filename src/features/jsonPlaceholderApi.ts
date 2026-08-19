import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const jsonPlaceholderApi = createApi({
  reducerPath: 'jsonPlaceholderApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  endpoints: (builder) => ({
    getPosts: builder.query<any[], void>({
      query: () => 'posts',
    }),
    getUsers: builder.query<any[], void>({
      query: () => 'users',
    }),
  }),
});

export const { useGetPostsQuery, useGetUsersQuery } = jsonPlaceholderApi; 