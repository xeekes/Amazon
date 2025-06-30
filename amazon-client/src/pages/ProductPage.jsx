import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import styles from "./ProductPage.module.scss";
import Button from "../components/Button/Button";
import ReviewModal from "../components/ReviewModal/ReviewModal";
import ModalPopup from "../components/ModalPopup/ModalPopup";
import AvatarPlacholder from "../images/avatar-placeholder.webp";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ProductSlider from "../components/ProductSlider/ProductSlider"; // Импортируем компонент ProductSlider

import { useCart } from "../context/CartContext";

import AuthFlow from "../components/AuthFlow/AuthFlow";
import {
  StarFull,
  StarEmpty,
  ArrowDown,
  ArrowUp,
  ArrowRight,
  Plus,
  Verified,
  ArrowLeft,
  Check
} from "../iconComponents/index";
import Catalog from "../components/Catalog/Catalog";

export default function ProductPage() {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const { id } = useParams();
  const { openCart } = useCart();
  const [features, setFeatures] = useState([]);
  const [details, setDetails] = useState([]);
  const [tags, setTags] = useState([]);
const [selectedRatingFilter, setSelectedRatingFilter] = useState(null); // null = All
const [sortOrder, setSortOrder] = useState("desc"); // "desc" = most recent
const [showReviewModal, setShowReviewModal] = useState(false);
  const { user } = useAuth();
  const [visibleReviewsCount, setVisibleReviewsCount] = useState(5);

  const [authOpen, setAuthOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, text: "" });
  const [openStates, setOpenStates] = useState({});
  const navigate = useNavigate();
const [ratingDistribution, setRatingDistribution] = useState({
  5: 0, 4: 0, 3: 0, 2: 0, 1: 0,
});

  const token = localStorage.getItem("token");
  // const handleUserClick = () => {
  //   
  // };


const toggle = (index) => {
  setOpenStates((prev) => ({
    ...prev,
    [index]: !prev[index],
  }));
};

const getFilteredReviews = () => {
  let filtered = [...reviews];

  if (selectedRatingFilter) {
    filtered = filtered.filter((r) => r.rating === selectedRatingFilter);
  }

  filtered.sort((a, b) => {
    const dateA = new Date(a.createdAt || a.date); // adjust field name if needed
    const dateB = new Date(b.createdAt || b.date);

    return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
  });

  return filtered;
};

const handleSeeMore = () => {
  setVisibleReviewsCount((prev) => prev + 5); // увеличиваем на 5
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
    
    axios.get(`/products/${id}/features`).then(res => setFeatures(res.data)).catch(() => setFeatures([]));
    axios.get(`/products/${id}/details`).then(res => setDetails(res.data)).catch(() => setDetails([]));
    axios.get(`/products/${id}/tags`).then(res => setTags(res.data)).catch(() => setTags([]));
axios
  .get(`/reviews/product/${id}`)
  .then((res) => {
    setReviews(res.data);

    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    res.data.forEach((r) => counts[r.rating]++);
    const total = res.data.length;
    const percentages = {};

    for (let i = 1; i <= 5; i++) {
      percentages[i] = total ? Math.round((counts[i] / total) * 100) : 0;
    }

    setRatingDistribution(percentages);
  })
  .catch(() => {
    setReviews([]);
    setRatingDistribution({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });

    
  }, [id]);

  function renderStars(rating) {
    const stars = [];
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= rounded ? <StarFull key={i} /> : <StarEmpty key={i} />);
    }
    return stars;
  }

  // const submitReview = async (e) => {
  //   e.preventDefault();
  //   try {
  //     await axios.post(
  //       "/reviews",
  //       {
  //         productId: product.id,
  //         text: newReview.text,
  //         rating: newReview.rating,
  //       },
  //       {
  //         headers: { Authorization: `Bearer ${token}` },
  //       }
  //     );

  //     const res = await axios.get(`/reviews/product/${id}`);
  //     setReviews(res.data);
  //     setNewReview({ rating: 5, text: "" });
  //   } catch (err) {
  //     console.error("Ошибка добавления отзыва", err);
  //     alert("Не удалось добавить отзыв");
  //   }
  // };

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
  {features.map((item, index) => (
    <li key={index} className={styles.featureItem}>
      <button className={styles.featureHeader} onClick={() => toggle(index)}>
        {item.title}
        {openStates[index] ? <ArrowUp /> : <ArrowDown />}
      </button>
      {openStates[index] && (
        <p className={styles.featureContent}>{item.text}</p>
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
              <span>In stock</span>
            </div>
            <div className={styles.row}>
              <p>Payment methods</p>
              <ArrowRight style={{ color: "#0e2042" }}/>
            </div>
            <div className={styles.row}>
              <p>Security</p>
              <ArrowRight style={{ color: "#0e2042" }}/>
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
          
          {details.map((item, index) => (
  <div key={index} className={styles.product_details_item}>
    <h4>{item.title}</h4>
    <p>{item.text}</p>
  </div>
))}

        </div>
      </section>

      <div className={styles.reviews_section}>
        <h3>Customer reviews</h3>
        <div className={`${styles.review_section_container}`}>
          <div className={styles.reviews_stats}>
            <div className={styles.reviews_stats_stats}>
         
              <div className={styles.reviews_stats_stats_left}>
                <div className={styles.inner}>
                  <p className={styles.reviews_stats_stats_number}><span>{Math.round(product.rating)}</span>/5</p>
                  <div className={styles.stars}>{renderStars(product.rating)}</div>
                  <p className={styles.reviews_stats_stats_reviews}>{reviews.length}  reviews</p>
                </div>
 
              </div>
              <div className={styles.reviews_stats_stats_right}>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className={styles.row}>
                    <p>{rating}</p>
                    <div className={styles.progress_container}>
                      <div className={`${styles.black_bg} ${styles.progress}`}></div>
                      <div
                        className={`${styles.green_progress} ${styles.progress}`}
                        style={{ width: `${ratingDistribution[rating]}%` }}
                      ></div>
                    </div>
                    <p>{ratingDistribution[rating]}%</p>
                  </div>
                ))}

              </div>
            

            </div>
                
            <div className={styles.reviews_stats_info}>
            <div>
              <Verified></Verified>
              <p>All opinions confirmed by purchase.</p>
            </div>
            <a><p>Learn more</p><ArrowRight></ArrowRight></a>
            </div>
            <div className={styles.reviews_stats_tags}>
            <h4>Frequent tags</h4>
            <div className={styles.tags}>
              {tags.map((tag, index) => (
                <span key={index} className={styles.tag}>
                  {tag.value}
                </span>
              ))}
            </div>
            </div>
          </div>
          <div className={styles.reviews_full_block}>
            <div className={styles.reviews_filter_bar}>
              <div className={styles.rating_filters}>
                <button
                  onClick={() => setSelectedRatingFilter(null)}
                  className={selectedRatingFilter === null ? styles.active : ""}
                >
                All
                </button>
                {[5, 4, 3, 2, 1].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRatingFilter(star)}
                    className={selectedRatingFilter === star ? styles.active : ""}
                  >
                    {star} <StarFull style={{ color: "#4a7bd9" }} />
                  </button>
                ))}
              </div>

              <div className={styles.sort_select}>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="desc">Most recent</option>
                  <option value="asc">Older reviews</option>
                </select>
              </div>
            </div>
            <hr />
            <button
              className={styles.create_review_btn}
              onClick={() => {
                if (user) {
                  console.log('1');
                  setShowReviewModal(true);
                } else {
                  console.log('2');
                  setAuthOpen(true);
                }
              }}
            >
              <Plus strokeWidth={1} style={{ color: "#4a7bd9" }} />
              Create review
            </button>




            <div className={styles.reviews_list}>

              {getFilteredReviews().slice(0, visibleReviewsCount).map((r) => (
              
                <div key={r.id} className={styles.review_card}>
                  <div className={styles.review_header}>
                    <div className={styles.avatar_and_name}>
                      <div className={styles.avatar}>
                        <img
                          src={r.userPhotoUrl || AvatarPlacholder}
                          alt="avatar"
                          className={styles.avatarImage}
                        />
                      </div>

                      <p className={styles.name}>{r.userName ?? "User"}</p>
                    </div>
                    <p className={styles.date}>
                      {new Date(r.createdAt ?? Date.now()).toLocaleDateString()}
                    </p>
                  </div>
              
                  <div className={styles.review_rating}>{renderStars(r.rating)}</div>
              
                  <h4 className={styles.review_title}>{r.title}</h4>
                  <p className={styles.review_text}>{r.text}</p>
                  {r.images?.length > 0 && (
  <div className={styles.review_images}>
    {r.images.map((imgUrl, index) => (
      <img
        key={index}
        src={imgUrl}
        alt={`review-img-${index}`}
        className={styles.review_image}
      />
    ))}
  </div>
)}

              
                  {/* Примеры тегов (замени на свои из r.tags если они есть) */}
                  {/* <div className={styles.tag_row}>
                    <span>High quality</span>
                    <span>Worth the price</span>
                  </div> */}
              
                  {/* <div className={styles.review_buttons}>
                    <button className={styles.helpful_btn}>Helpful</button>
                    <button className={styles.translate_btn}>Translate</button>
                  </div> */}
              
                  {/* Заглушка для лайков */}
                  {/* <p className={styles.helpful_count}>You and 25 people found this helpful</p> */}
                </div>
              ))}
            </div>
            {visibleReviewsCount < getFilteredReviews().length && (
<Button style={{ margin: "0 auto", display: "block" }} onClick={handleSeeMore} variant="secondary">
  See More
</Button>

)}

          </div>
        </div>

        {showReviewModal && (
  <ReviewModal
    onClose={() => setShowReviewModal(false)}
    onSubmit={async (reviewData) => {
if (reviewData.photos.length > 0) {
  const formData = new FormData();
  formData.append("title", reviewData.title);
  formData.append("text", reviewData.text);
  formData.append("rating", reviewData.rating);
  formData.append("productId", id);

  reviewData.photos.forEach((file) => {
    formData.append("images", file);
  });

  await axios.post("/reviews/with-images", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
} else {
  await axios.post("/reviews", {
    title: reviewData.title,
    text: reviewData.text,
    rating: reviewData.rating,
    productId: id,
  }, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
setIsSuccessModalOpen(true);
axios
  .get(`/reviews/product/${id}`)
  .then((res) => {
    setReviews(res.data);

    // 1. Обновляем рейтинг (среднее)
    const averageRating =
      res.data.reduce((acc, review) => acc + review.rating, 0) /
      res.data.length;
    setProduct((prev) => ({ ...prev, rating: averageRating }));

    // 2. Обновляем распределение рейтинга
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    res.data.forEach((r) => counts[r.rating]++);
    const total = res.data.length;
    const percentages = {};

    for (let i = 1; i <= 5; i++) {
      percentages[i] = total ? Math.round((counts[i] / total) * 100) : 0;
    }

    setRatingDistribution(percentages);
  })
  .catch(() => {
    setReviews([]);
    setRatingDistribution({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });

    }}
  />
        )}
      </div>
        <ProductSlider cardSmall={true} title="Trending Now" type="trending" />
        <ProductSlider cardSmall={true} title="Sale" type="sale" />

      {authOpen && <AuthFlow onClose={() => setAuthOpen(false)} />}
        {isSuccessModalOpen && (
  <ModalPopup
    title="Спасибо за отзыв!"
    text="Ваш отзыв был успешно отправлен и скоро появится на странице товара."
    onClose={() => setIsSuccessModalOpen(false)}
    buttons={[
      {
        text: 'ОК',
        type: 'secondary',
        onClick: () => setIsSuccessModalOpen(false),
      },
    ]}
  />
)}

    </div>
  

  );
}
