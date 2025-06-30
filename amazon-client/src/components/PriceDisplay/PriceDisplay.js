import styles from "./PriceDisplay.module.scss";

export default function PriceDisplay({ price, fontSize1, fontSize2, color }) {
  const [main, decimal] = price.toFixed(2).split(".");

  return (
    <div className={styles.block}>
        <p style={{fontSize: `${fontSize1}rem`, color: {color}}}>$</p>
      <p style={{fontSize: `${fontSize1}rem`, color: {color}}} className={styles.main}>{main}</p>
      <p style={{fontSize: `${fontSize2}rem`, color: {color}}} className={styles.sub}>{decimal}</p>
    </div>
  );
}
