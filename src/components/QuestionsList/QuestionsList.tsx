import { Pagination } from '../Pagination/Pagination';
import { QuestionCard } from '../QuestionCard/QuestionCard';
import styles from './QuestionsList.module.css';

export function QuestionsList() {
  return (
    <section className={styles.questionsList}>
      <h1 className={styles.questionsList__header}>Вопросы React, JavaScript</h1>
      <QuestionCard />
      <Pagination />
    </section>
  );
}
