import { parseAsInteger, useQueryState } from "nuqs";

export const usePagination = ({ totalPages }: { totalPages: number }) => {
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
  
  const goToPreviousPage = () => {
    setPage(() => {
      if (page == null || page <=  0) return 0;
      return page - 1;
    });
  }

  const goToNextPage = () => {
    setPage(() => {
      if (page ===  totalPages) return totalPages;
      return page + 1;
    });
  }

  return {
    goToNextPage,
    goToPreviousPage,
    page,
  }
}
