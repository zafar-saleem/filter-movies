"use client";

import styles from "./Search.module.css";
import { useSearch } from "./hooks/useSearch";

export const Search = () => {
  const { searchMovieTitle } = useSearch();
  
  return (
    <section className={styles.search_field}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-search-icon lucide-search">
          <path d="m21 21-4.34-4.34"/>
          <circle cx="11" cy="11" r="8"/>
      </svg>
      <input
        type="search"
        name="search"
        className={styles.field_input}
        placeholder="Search for a movie"
        onChange={searchMovieTitle}
      />
    </section>
  )
}
