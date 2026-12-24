import styles from './QuestionCard.module.css';
import { useState } from 'react';
import { QuestionCardHeader } from './QuestionCardHeader/QuestionCardHeader';
import { QuestionCardContent } from './QuestionCardContent/QuestionCardContent';

type QuestionCardPropsType = {
  rating: number;
  level: number;
  title: string;
  code?: string;
  description: string;
};

export function QuestionCard({ rating, level, title, code, description }: QuestionCardPropsType) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <article className={styles.questionCard}>
      <QuestionCardHeader isOpen={isOpen} title={title} handleClick={handleClick} />

      {isOpen && <QuestionCardContent rating={rating} level={level} code={code} description={description} />}
    </article>
  );
}
