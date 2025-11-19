import React from 'react'
import styles from './EmblaCarousel.module.scss'

export const PrevButton = ({ emblaApi }) => {
  const scrollPrev = () => emblaApi && emblaApi.scrollPrev()

  return (
    <button className={`${styles.nav} ${styles.navPrev}`} onClick={scrollPrev}>
      <img src="/icon/anchor-left.png" alt="Prev" style={{ height: "20px" }} />
    </button>
  )
}

export const NextButton = ({ emblaApi }) => {
  const scrollNext = () => emblaApi && emblaApi.scrollNext()

  return (
    <button className={`${styles.nav} ${styles.navNext}`} onClick={scrollNext}>
      <img src="/icon/anchor-right.png" alt="Next" style={{ height: "20px" }} />
    </button>
  )
}
