import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { db, subscribeCollection } from "./db";

type Collection = "bookings" | "medOrders" | "pets" | "vaccinations";

export function useLiveShared(collection: Collection, opts?: { order?: string }) {
  const queryClient = useQueryClient();
  const queryKey = ["peta", collection, opts?.order ?? ""];

  useEffect(() => {
    return subscribeCollection(collection, () => {
      queryClient.invalidateQueries({ queryKey: ["peta", collection] });
    });
  }, [collection, queryClient]);

  const query = useQuery({
    queryKey,
    queryFn: () => db.listShared(collection, opts),
    staleTime: 15_000,
  });

  return {
    data: query.data ?? [],
    loading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}