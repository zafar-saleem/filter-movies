"use client";

import React from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import { CardPosterProps } from "./types";

export const CardPoster = ({ ...props }: CardPosterProps) => {
  const [imageError, setImageError] = React.useState(false);
  const {
    title,
    src,
  } = props;

  return (
    <Image
      src={
        imageError
          ? `https://images.pexels.com/photos/28216688/pexels-photo-28216688.png`
            : src === undefined
              ? `https://images.pexels.com/photos/28216688/pexels-photo-28216688.png`
              : src
      }
      width={2000}
      height={2000}
      alt={title}
      className={styles.card_poster}
      placeholder="blur"
      blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
      onError={() => setImageError(true)}
    />
  )
}
