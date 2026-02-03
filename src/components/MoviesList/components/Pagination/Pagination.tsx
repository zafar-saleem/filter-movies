"use client";

import styles from "./styles.module.css";
import { usePagination } from "./hooks/usePagination";

export const Pagination = ({ totalPages }: { totalPages: number }) => {
  const { goToNextPage, goToPreviousPage, page } = usePagination({ totalPages });
  return (
    <div className={styles.pagination}>
      <button
        className={styles.button_prev}
        onClick={goToPreviousPage}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <span>{page} / {totalPages}</span>
      <button
        className={styles.button_next}
        onClick={goToNextPage}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  )
}