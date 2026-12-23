import styles from './QuestionCard.module.css';
import accordionOpened from '../../assets/accordeon-opened.svg';
import accordionClosed from '../../assets/accordeon-closed.svg';
import { useState } from 'react';

export function QuestionCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.questionCard}>
      <h2 className={styles.questionCard__header}>
        <button type="button" className={styles.questionCard__trigger} aria-expanded={isOpen}>
          <span className={styles.questionCard__text}>Что такое Virtual DOM, и как он работает?</span>
          <img src={isOpen ? accordionOpened : accordionClosed} alt="" />
        </button>
      </h2>
    </div>
  );
}
