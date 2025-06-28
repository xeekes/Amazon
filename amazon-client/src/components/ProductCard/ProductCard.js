import { Link } from "react-router-dom";
import styles from "./ProductCard.module.scss";
import { StarFull, Comments, DiscountBg } from "../../iconComponents/index"; // Adjust the import based on your icon structure
export default function ProductCard({ product, small = false }) {
  const rawPrice = product?.price ?? "0";
  const rawDiscount = product?.discount ?? "0";
  const rawRating = product?.rating ?? "0";

  const price = parseFloat(rawPrice.toString().replace(",", "."));
  const discount = parseFloat(rawDiscount.toString().replace(",", "."));
  const rating = parseFloat(rawRating.toString().replace(",", "."));
  const reviewCount = product?.reviewCount ?? product?.reviewsCount ?? 0;

  const hasDiscount = discount > 0;
  const discountedPrice = hasDiscount
    ? (price - (price * discount) / 100).toFixed(2)
    : null;
  function splitPrice(priceString) {
    const [dollars, cents] = priceString.split(".");
    return { dollars, cents };
  }
  return (
    <Link
      to={`/product/${product.id}`}
      className={`${styles.card} ${small ? styles.small : ""}`}
    >
      <img src={product.imageUrl} alt={product.name} />
      <div className={styles.card_info}>
        {hasDiscount && (
          <div className={styles.discountBadge}>
            <div className={styles.discountBadge_inner}>
              <p>-{discount}%</p>
              <DiscountBg />
            </div>
          </div>
        )}

        <h3>{product.name}</h3>
        {(rating > 0 || reviewCount > 0) && (
          <div className={styles.rating}>
            {rating > 0 && (
              <div className={styles.stars}>
                <StarFull />
                <p>{rating.toFixed(1)}</p>
              </div>
            )}
            {reviewCount > 0 && (
              <div className={styles.reviews}>
                <Comments />
                <span>{reviewCount}</span>
              </div>
            )}
          </div>
        )}
        <div className={styles.priceSection}>
          {hasDiscount ? (
            <>
              <span className={styles.newPrice}>
                ${splitPrice(discountedPrice).dollars}
                <sup>{splitPrice(discountedPrice).cents}</sup>
              </span>
              <span className={styles.oldPrice}>${price}</span>
            </>
          ) : (
            <span className={styles.newPrice}>
              ${splitPrice(price.toFixed(2)).dollars}
              <sup>{splitPrice(price.toFixed(2)).cents}</sup>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
