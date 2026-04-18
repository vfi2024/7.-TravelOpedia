import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const randomDestinationApi = createApi({
  reducerPath: "apiRandomdestination",
  baseQuery: fetchBaseQuery({ baseUrl: "https://randomuser.me/api/" }),
  tagTypes: ["Destinations"],
  endpoints: (builder) => ({
    getRandomDestination: builder.query({
      query: () => ({
        url: "",
        method: "GET",
        params: {},
      }),
      transformResponse: (res) => {
        const user = res.results[0];
        return {
          city: user.location.city,
          country: user.location.country,
        };
      },
    }),
  }),
});

export const { useGetRandomDestinationQuery } = randomDestinationApi;
