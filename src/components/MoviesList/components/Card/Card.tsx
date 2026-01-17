import CardFigcaption from "./components/CardFigcaption";
import CardPoster from "./components/CardPoster";
import CardRatings from "./components/CardRatings";
import CardTitle from "./components/CardTitle";
import styles from "./styles.module.css";
import { CardProps } from "./types";

export const Card = ({ children, ...props }: CardProps) => {
  return (
    <figure key={props.id} className={styles.card}>
      {children}
    </figure>
  )
}

Card.CardPoster = CardPoster;
Card.CardTitle = CardTitle;
Card.CardRatings = CardRatings;
Card.CardFigcaption = CardFigcaption;

export default Card;
