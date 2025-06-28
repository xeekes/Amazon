import { useState } from "react";
import styles from "./AuthFlow.module.scss";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPasswordForm from "./ForgotPasswordForm";
import SendCodeForm from "./SendCodeForm";
import ResetPasswordForm from "./ResetPasswordForm";
import FinishRegistration from "./FinishRegistration";
import AuthImg from "../../images/auth-img.png";
export default function AuthFlow({ onClose }) {
  const [step, setStep] = useState("login");

  const goTo = (next) => () => setStep(next);

  return (
    <div className={styles.overlay}>
      <div className={styles.auth_modal}>
        <button className={styles.close} onClick={onClose}>
          ×
        </button>
        <div className={styles.auth_modal_content}>
          {step === "login" && (
            <LoginForm
              onRegister={goTo("register")}
              onForgot={goTo("forgot")}
              onSuccess={onClose}
            />
          )}
          {step === "register" && (
            <RegisterForm onBack={goTo("login")} onNext={goTo("finish")} />
          )}
          {step === "forgot" && (
            <ForgotPasswordForm
              onBack={goTo("login")}
              onNext={goTo("sendCode")}
            />
          )}
          {step === "sendCode" && (
            <SendCodeForm
              onBack={goTo("forgot")}
              onNext={goTo("resetPassword")}
            />
          )}
          {step === "resetPassword" && (
            <ResetPasswordForm onSuccess={onClose} />
          )}
          {step === "finish" && <FinishRegistration onSuccess={onClose} />}
        </div>
        <img src={AuthImg} alt="Auth visual" />
      </div>
    </div>
  );
}
