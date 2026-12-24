import styles from './QuestionCardContent.module.css';
import menuIcon from '../../../assets/menu-icon.svg';
import { CodeBlock } from '../CodeBlock/CodeBlock';

type QuestionCardContentPropsType = {
  rating: number;
  level: number;
  code?: string;
  description: string;
};

export function QuestionCardContent({ rating, level, code, description }: QuestionCardContentPropsType) {
  return (
    <div className={styles.questionCardContent__content}>
      <div className={styles.questionCardContent__meta}>
        <div className={styles.questionCardContent__metaItem}>
          Рейтинг: <span className={styles.questionCardContent__metaValue}>{rating}</span>
        </div>
        <div className={styles.questionCardContent__metaItem}>
          Сложность: <span className={styles.questionCardContent__metaValue}>{level}</span>
        </div>

        <button type="button" className={styles.questionCardContent__menu} aria-label="Дополнительные действия">
          <img src={menuIcon} alt="" />
        </button>
      </div>

      {code && <CodeBlock code={code} />}

      <p className={styles.questionCardContent__answer}>{description}</p>
    </div>
  );
}
