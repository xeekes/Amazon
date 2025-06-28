import styles from "./AuthFlow.module.scss";
import Button from "../Button/Button";

export default function FinishRegistration({ onSuccess }) {
  return (
    <div className={styles.finish_screen}>
      <h1>🎉 You're all set!</h1>
      <h3>Welcome aboard. Let’s get started.</h3>
      <Button onClick={onSuccess}>Continue</Button>
    </div>
  );
}
