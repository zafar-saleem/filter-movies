import { RATINGS } from "./constants";
import styles from "./styles.module.css";
import { CardRatingsProps } from "./types";

export const CardRatings = ({ ratings }: CardRatingsProps) => {
  if (ratings) {
    return (
      <>
        <button
          className={styles.card_ratings}
          data-text={RATINGS[ratings as keyof typeof RATINGS]}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgb(220 220 220)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-info-icon lucide-info">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4"/>
              <path d="M12 8h.01"/>
          </svg>
        </button>
      </>
    )
  }

  return null;
}
