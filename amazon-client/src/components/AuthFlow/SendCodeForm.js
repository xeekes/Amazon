import styles from "./AuthFlow.module.scss";
import Button from "../Button/Button";

export default function SendCodeForm({ onBack, onNext }) {
  return (
    <form>
      <h1>Enter the code</h1>
      <h3>Check your inbox for the 6-digit code</h3>
      <div className={styles.form_fields}>
        <input
          type="text"
          maxLength={6}
          placeholder="------"
          className={styles.codeInput}
          required
        />
      </div>
      <Button onClick={onNext}>Continue</Button>

      <p>
        <span onClick={onBack}>← Back</span>
      </p>
    </form>
  );
}
