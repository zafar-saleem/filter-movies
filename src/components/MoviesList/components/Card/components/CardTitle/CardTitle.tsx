import { Props } from "isite/types/types";
import styles from "./styles.module.css";

export const CardTitle = ({ children }: Props) => {
  return (
    <span className={styles.card_title}>{children}</span>
  )
}