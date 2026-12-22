import logo from '../../assets/logo.svg';
import { Button } from '../Button/Button';
import styles from './Header.module.css';

export function Header() {
  function onClickHandler() {
    console.log('click');
  }

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <img src={logo} alt="logo" />
        <nav className={styles.header__navigation}>
          <ul className={styles.header__navigationList}>
            <li className={styles.header__navigationItem}>
              <a>База вопросов</a>
            </li>
            <li className={styles.header__navigationItem}>
              <a>Тренажёр</a>
            </li>
            <li className={styles.header__navigationItem}>
              <a>Материалы</a>
            </li>
            <li className={styles.header__navigationItem}>
              <a>Навыки (hh)</a>
            </li>
          </ul>
        </nav>
        <div className={styles.header__buttons}>
          <Button name="Вход" className="header__buttonsLogin" callback={onClickHandler} />
          <Button name="Регистрация" className="header__buttonsRegistration" callback={onClickHandler} />
        </div>
      </div>
    </header>
  );
}
