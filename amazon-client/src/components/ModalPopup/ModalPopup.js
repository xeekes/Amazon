// src/components/ModalPopup/ModalPopup.jsx
import React from 'react';
import styles from './ModalPopup.module.scss';
import Button from '../Button/Button';
const ModalPopup = ({ title, text, buttons = [], onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className={styles.buttons}>
          {buttons.map((btn, index) => (
            <Button onClick={btn.onClick} variant={btn.type}>
              {btn.text}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModalPopup;
