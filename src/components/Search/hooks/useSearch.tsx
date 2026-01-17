import { debounce } from "@tanstack/react-pacer";
import { parseAsInteger, useQueryState } from "nuqs";

export const useSearch = () => {
  const [_s, setSearch] = useQueryState('search', { defaultValue: "" });
  const [_p, setPage] = useQueryState('page', parseAsInteger.withDefault(1));

  const searchMovieTitle = debounce((event) => {
    setSearch(event.target.value);
    setPage(1);
  }, { wait: 500 });

  return {
    searchMovieTitle,
  }
}
