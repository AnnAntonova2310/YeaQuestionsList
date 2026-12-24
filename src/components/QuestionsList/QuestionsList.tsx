import { Pagination } from '../Pagination/Pagination';
import { QuestionCard } from '../QuestionCard/QuestionCard';
import styles from './QuestionsList.module.css';

export function QuestionsList() {
  return (
    <section className={styles.questionsList}>
      <h1 className={styles.questionsList__header}>Вопросы React, JavaScript</h1>
      <QuestionCard
        rating={4}
        level={10}
        title="Что такое Virtual DOM, и как он работает?"
        description="Virtual DOM (виртуальный DOM) — это программная концепция, используемая в разработке веб-приложений для
          повышения эффективности обновлений интерфейса. Это представление реального DOM (структуры документа,
          отображаемого в браузере) в памяти, которое позволяет оптимизировать изменения, минимизируя взаимодействие с
          реальным DOM, что ускоряет рендеринг и обновление страниц. При изменении данных приложения Virtual DOM
          сравнивает новое состояние с предыдущим и обновляет только те части реального DOM, которые изменились, вместо
          перерисовки всего документа."
      />
      <QuestionCard
        rating={5}
        level={9}
        title="Чем отличаются props от state в React?"
        description="Props — это данные, которые компонент получает извне и не должен изменять самостоятельно. State — это состояние компонента, обновление которого может инициировать повторный рендеринг."
      />
      <QuestionCard
        rating={4}
        level={8}
        title="В чём разница между useMemo и useCallback?"
        description="Хук useMemo позволяет мемоизировать результат вычисления, а useCallback — ссылку на функцию. Оба хука принимают массив зависимостей. Пока зависимости не изменились, React обычно возвращает ранее сохранённое значение или функцию. Эти хуки используются для оптимизации производительности, но их не следует применять без необходимости."
      />
      <QuestionCard
        rating={5}
        level={10}
        title="Что такое Event Loop в JavaScript?"
        description="Event Loop — это механизм, который координирует выполнение синхронного и асинхронного кода. В браузере после завершения текущей задачи и освобождения стека вызовов выполняются микрозадачи. Затем браузер может обновить интерфейс и перейти к следующей задаче. К микрозадачам относятся обработчики Promise и queueMicrotask, а к задачам — например, колбэки setTimeout и обработчики пользовательских событий."
      />
      <QuestionCard
        rating={5}
        level={6}
        title="Что такое замыкание в JavaScript?"
        code={`function createCounter() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`}
        description="Замыкание — это комбинация функции и её лексического окружения. Благодаря замыканию функция сохраняет доступ к переменным внешней области видимости даже после завершения выполнения внешней функции. Замыкания используются для инкапсуляции данных, создания приватных переменных, каррирования и реализации функций высшего порядка."
      />
      <Pagination />
    </section>
  );
}
