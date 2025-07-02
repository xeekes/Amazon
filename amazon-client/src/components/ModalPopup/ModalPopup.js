import React from 'react';
import styles from './ModalPopup.module.scss';
import Button from '../Button/Button';

const ModalPopup = ({ title, text, children, buttons = [], onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        {children && <div className={styles.content}>{children}</div>}
        <div className={styles.buttons}>
          {buttons.map((btn, index) => (
            <Button key={index} onClick={btn.onClick} variant={btn.type}>
              {btn.text}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModalPopup;
