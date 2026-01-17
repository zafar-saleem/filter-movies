import { parseAsInteger, useQueryState } from "nuqs";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchMoviesList } from "isite/utils/fetchMovies";

export const useFetchMoviesList = () => {
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
  const [search] = useQueryState('search');
  const [genre] = useQueryState('genre');

  const { status, data, error, isFetching, isPlaceholderData } = useQuery({
    queryKey: ['movies', page, search, genre],
    queryFn: () => fetchMoviesList(page ?? 0, search ?? null, genre ?? null),
    placeholderData: keepPreviousData,
    staleTime: 5000,
  });

  return {
    status,
    data,
    error,
    isFetching,
    isPlaceholderData,
    search,
  }
}