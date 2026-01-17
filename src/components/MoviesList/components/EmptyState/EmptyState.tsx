import styles from "./styles.module.css";

export const EmptyState = () => {
  return (
    <section className={styles.empty_state}>
      <p>Movies not found.</p>
    </section>
  )
}