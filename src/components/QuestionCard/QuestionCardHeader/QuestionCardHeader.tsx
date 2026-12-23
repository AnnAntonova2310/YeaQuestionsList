import styles from './QuestionCardHeader.module.css';
import accordionOpened from '../../../assets/accordeon-opened.svg';
import accordionClosed from '../../../assets/accordeon-closed.svg';

type QuestionCardHeaderPropsType = {
  isOpen: boolean;
  title: string;
  handleClick: () => void;
};

export function QuestionCardHeader({ isOpen, title, handleClick }: QuestionCardHeaderPropsType) {
  return (
    <h2 className={styles.questionCardHeader__header}>
      <button type="button" className={styles.questionCardHeader__trigger} aria-expanded={isOpen} onClick={handleClick}>
        <span className={styles.questionCardHeader__text}>{title}</span>
        <img src={isOpen ? accordionOpened : accordionClosed} alt="" />
      </button>
    </h2>
  );
}
