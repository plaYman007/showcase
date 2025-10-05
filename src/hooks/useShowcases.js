import { useQuery } from "@tanstack/react-query";
import { fetchShowcases } from "../services/showcaseService";

export function useShowcases() {
  return useQuery({
    queryKey: ["showcases"],
    queryFn: fetchShowcases,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}