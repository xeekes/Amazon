import styles from "./AuthFlow.module.scss";
import InputField from "../InputField/InputField";
import Button from "../Button/Button";

export default function ResetPasswordForm({ onSuccess }) {
  return (
    <form>
      <h1>Reset your password</h1>
      <h3>Create a new password for your account</h3>
      <div className={styles.form_fields}>
        <InputField
          label="New password"
          id="newPassword"
          placeholder="New password"
          type="password"
          required
        />
        <InputField
          label="Confirm password"
          id="confirmPassword"
          placeholder="Repeat new password"
          type="password"
          required
        />
      </div>
      <Button onClick={onSuccess}>Save</Button>
    </form>
  );
}
