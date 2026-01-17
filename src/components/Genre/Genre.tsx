"use client";

import styles from "./styles.module.css";
import { GENRE_LIST } from "./constants";
import { useFilterGenreBased } from "./hooks/useFilterGenreBased";

export const Genre = () => {
  const { filterBasedOnGenre } = useFilterGenreBased();

  return (
    <section className={styles.genre_section}>
      <span className={styles.genre_title}>Genres</span>
      {
        GENRE_LIST.map((genre, index) => (
          <label className={styles.genre_label} key={index}>
            <input
              type="radio"
              value={genre.name}
              name={`genre`}
              id={genre.value}
              className={styles.label_input}
              onChange={filterBasedOnGenre}
            />
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-check-icon lucide-check">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            <span className={styles.label_text}>{genre.name}</span>
          </label>
        ))
      }
    </section>
  )
}
