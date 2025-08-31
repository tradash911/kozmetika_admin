import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/getMe";

export const useAuthUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};
