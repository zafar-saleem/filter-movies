"use client";

import styles from "./styles.module.css";
import Card from "./components/Card";
import EmptyState from "./components/EmptyState";
import {
  useFetchMoviesList,
} from "./hooks/useFetchMoviesList";
import Pagination from "./components/Pagination";
import { Movie } from "./types";

export const MoviesList = () => {
  const {
    data,
    error,
    isFetching,
    search,
  } = useFetchMoviesList();

  if (isFetching) {
    return (
      <p className={styles.pending}>Loading...</p>
    )
  }

  if (error) {
    return (
      <p className={styles.error}>{error.message}</p>
    )
  }

  if (data?.data?.data?.length <= 0) {
    return (
      <section className={styles.movies_container}>
        <h1 className={styles.page_title}>Movies</h1>
        <EmptyState />
      </section>
    )
  }

  return (
    <>
      <section className={styles.movies_container}>
        <div className={styles.movies_bar}>
          <h1 className={styles.page_title}>Movies</h1>
          {
            search && (<span className={styles.total_count}>{data.data.data.length} movies found</span>)
          }
        </div>
        <div className={styles.movies_grid}>
          {
            data?.data?.data?.map((movie: Movie) => (
              <Card key={movie.id} {...movie}>
                <Card.CardPoster src={movie.posterUrl} title={movie.title} />
                <Card.CardFigcaption>
                  <Card.CardTitle>{movie.title}</Card.CardTitle>
                  <Card.CardRatings ratings={movie.rating} />
                </Card.CardFigcaption>
              </Card>
            ))
          }
        </div>
      </section>
      <Pagination totalPages={data?.data?.totalPages} />
    </>
  )
}
