import { Filters } from '../../components/Filters/Filters';
import { QuestionsList } from '../../components/QuestionsList/QuestionsList';
import styles from './QuestionsPage.module.css';

export function QuestionsPage() {
  return (
    <main className={styles.questionsPage}>
      <QuestionsList />
      <Filters />
    </main>
  );
}
