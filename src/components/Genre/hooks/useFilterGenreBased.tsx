import { parseAsInteger, parseAsString, useQueryState } from "nuqs";

export const useFilterGenreBased = () => {
  const [_g, setGenre] = useQueryState('genre', parseAsString.withDefault(""));
  const [_p, setPage] = useQueryState('page', parseAsInteger.withDefault(1));

  const filterBasedOnGenre = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      if (event.target.value === "All")
        return setGenre("");
      return setGenre(event.target.value);
    }

    setPage(1);
    return setGenre("");
  };

  return {
    filterBasedOnGenre,
  }
}
