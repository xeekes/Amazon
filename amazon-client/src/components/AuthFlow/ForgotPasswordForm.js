import styles from "./AuthFlow.module.scss";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";

export default function ForgotPasswordForm({ onBack, onNext }) {
  return (
    <form>
      <h1>Forgot your password?</h1>
      <h3>We'll send a code to your email</h3>
      <div className={styles.form_fields}>
        <InputField label="Email" id="email" placeholder="Enter your email" />
      </div>
      <Button onClick={onNext}>Send Code</Button>

      <p>
        <span onClick={onBack}>← Back to login</span>
      </p>
    </form>
  );
}
