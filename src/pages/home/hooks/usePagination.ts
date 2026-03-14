import { useMemo, useState, useEffect } from "react";

/**
 * usePagination<T>
 * A reusable, generic pagination hook
 *
 * @param items - array of items to paginate
 * @param pageSize - how many items per page
 */
export const usePagination = <T,>(items: T[], pageSize: number) => {
  const [currentPage, setCurrentPage] = useState(1);

  // total number of available pages
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  // when items change (search, sort, filters), reset page to 1
  useEffect(() => {
    setCurrentPage(1);
  }, [items]);

  // slice items based on the current page
  const pagedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    const end = currentPage * pageSize;
    return items.slice(start, end);
  }, [items, currentPage, pageSize]);

  // Safe page setter (cleans incorrect values)
  const setPage = (page: number) => {
    if (page < 1) {
      setCurrentPage(1);
    } else if (page > totalPages) {
      setCurrentPage(totalPages);
    } else {
      setCurrentPage(page);
    }
  };

  return {
    currentPage,
    totalPages,
    pagedItems,
    setPage,
  };
};