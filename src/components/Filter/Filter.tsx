import Genre from "../Genre";
import Search from "../Search";
import styles from "./styles.module.css";

export const Filter = () => {
  return (
    <section className={styles.filter_container}>
      <label className={styles.button_filter}>
        <input type="checkbox" className={styles.filter_toggle} />
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-list-filter-plus-icon lucide-list-filter-plus">
            <path d="M12 5H2"/>
            <path d="M6 12h12"/>
            <path d="M9 19h6"/>
            <path d="M16 5h6"/>
            <path d="M19 8V2"/>
        </svg>
      </label>
      <aside className={styles.filter_section}>
        <Search />
        <Genre />
      </aside>
    </section>
  )
}
