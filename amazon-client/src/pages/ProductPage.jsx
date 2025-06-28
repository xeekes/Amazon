import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import styles from "./ProductPage.module.scss";
import Button from "../components/Button/Button";
import {
  StarFull,
  StarEmpty,
  ArrowDown,
  ArrowUp
} from "../iconComponents/index";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, text: "" });
  const [openStates, setOpenStates] = useState({});

  const token = localStorage.getItem("token");

  const featuresList = [
    {
      title: "Soft fabric",
      content:
        "49% rayon, 34% polyester, 17%nylon. With good quality material, the shirt dress for women are lightweight, comfy, soft, breathable and skin-friendly (the current version does not include a belt).",
    },
    {
      title: "Unique design",
      content: "Button down shirt dress. Long sleeve shirt dresses, knee-length, side slit design, the front button makes it easy to dress up and dress down, which is a good choice to wear in daily life.",
    },
    {
      title: "Fashion matching",
      content: "Perfect with casual shoes, sandals, slippers, sneakers or boots. You can wear it as a cover up with bikini sets, monokinis and other swimwear. It's also great for everyday wear with a top and shorts.",
    },
    {
      title: "Various occasions",
      content: "Great for all occasions- casual, vacation, party, working, shopping, dating or daily wear. It also perfect to wear as a Simple Beach cover up shirt swimsuit blouse dress.",
    },
  ];

const toggle = (index) => {
  setOpenStates((prev) => ({
    ...prev,
    [index]: !prev[index],
  }));
};


  const addToCart = async () => {
    const cartItem = {
      productId: product.id,
      quantity: 1,
    };

    if (!token) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const existing = cart.find((item) => item.id === product.id);
      if (existing) existing.quantity += 1;
      else cart.push({ ...product, quantity: 1 });

      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to local cart!");
    } else {
      try {
        const res = await axios.get("/cartitem/user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const existing = res.data.find((item) => item.productId === product.id);

        if (existing) {
          await axios.put(
            "/cartitem",
            {
              id: existing.id,
              productId: existing.productId,
              quantity: existing.quantity + 1,
            },
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
        } else {
          await axios.post("/cartitem", cartItem, {
            headers: { Authorization: `Bearer ${token}` },
          });
        }

        alert("Added to server cart!");
      } catch (err) {
        console.error("Add to cart error:", err);
        alert("Failed to add to server cart");
      }
    }
  };

  useEffect(() => {
    axios
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(null));

    axios
      .get(`/reviews/product/${id}`)
      .then((res) => setReviews(res.data))
      .catch(() => setReviews([]));
  }, [id]);

  function renderStars(rating) {
    const stars = [];
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= rounded ? <StarFull key={i} /> : <StarEmpty key={i} />);
    }
    return stars;
  }

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "/reviews",
        {
          productId: product.id,
          text: newReview.text,
          rating: newReview.rating,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const res = await axios.get(`/reviews/product/${id}`);
      setReviews(res.data);
      setNewReview({ rating: 5, text: "" });
    } catch (err) {
      console.error("Ошибка добавления отзыва", err);
      alert("Не удалось добавить отзыв");
    }
  };

  if (!product) return <p className={styles.notFound}>Товар не найден</p>;

  return (
    <div className={`${styles.productPage_container} container`}>
      <section className={styles.main_block}>
        <div className={styles.image_and_info}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.main_block_image}
        />
        <div className={styles.main_block_info}>
          <h1 className={styles.name}>{product.name}</h1>
          <div className={styles.main_block_info_row}>
            <div className={styles.ratingBlock}>
              <div className={styles.stars}>{renderStars(product.rating)}</div>
              <p>{product.rating.toFixed(1)}</p>
            </div>

            <div className={styles.reviews}>
              <p className={styles.reviews_count}>
                {reviews.length} reviews
              </p>
            </div>

            <div className={styles.code}>
              <p>Code: 5498209487628</p>
            </div>
          </div>

          <div className={styles.about}>
            <h3>About product</h3>
            <div className={styles.features}>
              <ul>
                {featuresList.map((item, index) => (
  <li key={index} className={styles.featureItem}>
    <button
      className={styles.featureHeader}
      onClick={() => toggle(index)}
    >
      {item.title}
      {openStates[index] ? 
        <ArrowUp></ArrowUp> :
        <ArrowDown></ArrowDown>
      }

    </button>
    {openStates[index] && (
      <p className={styles.featureContent}>{item.content}</p>
    )}
  </li>
))}

              </ul>
            </div>
          </div>
        </div>
        </div>


        <div className={styles.main_block_purchase}>
          <h2 className={styles.price}>${product.price}</h2>

          <div className={styles.info}>
            <hr />
            <div className={styles.row}>
              <p>Status</p>
              <p>In stock</p>
            </div>
            <div className={styles.row}>
              <p>Payment methods</p>
            </div>
            <div className={styles.row}>
              <p>Security</p>
            </div>
            <hr />
            <div className={styles.row}>
              <p>Quantity</p>
            </div>
          </div>

          <div className={styles.buttons}>
            <Button onClick={addToCart} variant="primary">
              Buy now
            </Button>
            <Button variant="secondary" onClick={addToCart}>
              Add to cart
            </Button>
            <Button variant="tertiary" onClick={() => window.history.back()}>
              Add to wishlist
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.product_details}>
        <h3>Product details</h3>
        <div className={styles.product_details_grid}>
          <div className={styles.product_details_item}>
            <h4>Fabric type</h4>
            <p>49% rayon, 34% polyester, 17% nylon</p>   
          </div>
            <div className={styles.product_details_item}>
            <h4>Fabric type</h4>
            <p>49% rayon, 34% polyester, 17% nylon</p>   
          </div>
            <div className={styles.product_details_item}>
            <h4>Fabric type</h4>
            <p>49% rayon, 34% polyester, 17% nylon</p>   
          </div>
            <div className={styles.product_details_item}>
            <h4>Fabric type</h4>
            <p>49% rayon, 34% polyester, 17% nylon</p>   
          </div>
        </div>
      </section>

      <div className={styles.reviewsSection}>
        <h3>Customer reviews</h3>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className={styles.review}>
              <p>
                <strong>{r.userName ?? "User"}:</strong> ⭐ {r.rating}/5
              </p>
              <p>{r.text}</p>
            </div>
          ))
        )}
      </div>

      {/* {token && ( */}
        <form onSubmit={submitReview} className={styles.reviewForm}>
          <h3>Leave a Review</h3>
          <label>
            Rating:
            <select
              value={newReview.rating}
              onChange={(e) =>
                setNewReview({ ...newReview, rating: parseInt(e.target.value) })
              }
            >
              {[1, 2, 3, 4, 5].map((val) => (
                <option key={val} value={val}>
                  {val}
                </option>
              ))}
            </select>
          </label>
          <textarea
            value={newReview.text}
            onChange={(e) =>
              setNewReview({ ...newReview, text: e.target.value })
            }
            placeholder="Write your review..."
            required
          />
          <Button type="submit" variant="primary">
            Submit Review
          </Button>
        </form>
      {/* )} */}
    </div>
  );
}
