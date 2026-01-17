import { Props } from "isite/types/types";
import styles from "./styles.module.css";

export const CardFigcaption = ({ children }: Props) => {
  return (
    <figcaption className={styles.card_figcaption}>
      {children}
    </figcaption>
  )
}
