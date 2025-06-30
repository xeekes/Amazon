// components/ReviewModal.tsx
import styles from "./ReviewModal.module.scss";
import { useState } from "react";
import { StarFull, StarEmpty, Plus } from "../../iconComponents/index";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";
export default function ReviewModal({ onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
const [hoveredRating, setHoveredRating] = useState(0);


  const [photoFiles, setPhotoFiles] = useState([]); 
const [previews, setPreviews] = useState([]);

const handlePhotoChange = (e) => {
  const files = Array.from(e.target.files);
  setPhotoFiles(prev => [...prev, ...files]);
  const urls = files.map(file => URL.createObjectURL(file));
  setPreviews(prev => [...prev, ...urls]);
};




const handleSubmit = () => {
onSubmit({ rating, title, text, photos: photoFiles });

  console.log({rating, title, text, photoFiles});
  
  onClose();
};



  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Create review</h2>
        <hr></hr>
        <div className={styles.stars}>
          {[1, 2, 3, 4, 5].map((i) =>
            (hoveredRating || rating) >= i ? (
              <StarFull
                key={i}
                onClick={() => setRating(i)}
                onMouseEnter={() => setHoveredRating(i)}
                onMouseLeave={() => setHoveredRating(0)}
              />
            ) : (
              <StarEmpty
                key={i}
                onClick={() => setRating(i)}
                onMouseEnter={() => setHoveredRating(i)}
                onMouseLeave={() => setHoveredRating(0)}
              />
            )
          )}
        </div>

          <InputField
          value={title}
          id={"title"}
          maxLength={60}
            onChange={(e) => setTitle(e.target.value)}
          placeholder="Your opinion in a nutshell..."
          label="Title"></InputField>
          <InputField
          value={text}
            id={"description"}
          maxLength={1000}
            onChange={(e) => setText(e.target.value)}
          placeholder="Tell us more about your experiences..."
          label="Description"></InputField>

<div className={styles.photos_grid}>
  <a className={styles.item}>
    <Plus strokeWidth={1} style={{ color: "#0e2042" }} />
    <input
      type="file"
      accept="image/*"
      multiple
onChange={handlePhotoChange}

      className={styles.file_input}
    />
  </a>

{previews.map((url, index) => (
  <a className={styles.item}>
    <img
      key={index}
      src={url}
      alt={`preview-${index}`}
      className={styles.photo_preview}
    />
  </a>

))}

</div>



        <div className={styles.buttons}>
            <Button onClick={onClose} variant="secondary">Cancel</Button>
            <Button onClick={handleSubmit}>Create</Button>
        </div>
      </div>
    </div>
  );
}
