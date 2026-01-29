import { QueryClient } from "@tanstack/react-query";
import { Times } from "./times";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
      gcTime: Times.MINUTE * 4,
      staleTime: Times.MINUTE * 2,
      refetchOnReconnect: true,
      refetchOnMount: true,
      retry: false,
    },
  },
});
export default queryClient;
