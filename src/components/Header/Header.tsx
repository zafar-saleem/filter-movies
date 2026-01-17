import styles from "./styles.module.css";
import Image from "next/image";

export const Header = () => {
  return (
    <header className={styles.header}>
      <Image
        src={`https://images.pexels.com/photos/3137890/pexels-photo-3137890.jpeg`}
        width={2000}
        height={2000}
        alt=""
        className={styles.hero}
      />
    </header>
  )
}