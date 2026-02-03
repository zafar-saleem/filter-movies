"use client";

import { Suspense } from "react";
import MoviesList from "isite/components/MoviesList";
import styles from "./page.module.css";
import Filter from "isite/components/Filter";
import { SetToken } from "isite/utils/token";
import Header from "isite/components/Header";

export default function Home() {
  const token = SetToken();

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <Suspense fallback={<div>Loading filters...</div>}>
          <Filter />
        </Suspense>
        <Suspense fallback={<div>Loading movies...</div>}>
          <MoviesList />
        </Suspense>
      </main>
    </div>
  );
}
