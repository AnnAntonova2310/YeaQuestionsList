import footerLogo from '../../assets/footer-logo.svg';
import figmaLogo from '../../assets/figma-logo.svg';
import telegramLogo from '../../assets/telegram-logo.svg';
import youtubeLogo from '../../assets/youtube-logo.svg';
import tiktokLogo from '../../assets/tiktok-logo.svg';
import githubLogo from '../../assets/github-logo.svg';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__info}>
          <img src={footerLogo} alt="footer-logo" />
          <p className={styles.footer__slogan}>Выбери, каким будет IT завтра, вместе с нами</p>
          <p className={styles.footer__description}>
            YeaHub — это полностью открытый проект, призванный объединить и улучшить IT-сферу. Наш исходный код доступен
            для просмотра на GitHub. Дизайн проекта также открыт для ознакомления в Figma.
          </p>
        </div>
        <div className={styles.footer__bottom}>
          <div className={styles.footer__legal}>
            <p>© 2024 YeaHub</p>
            <a>Документы</a>
          </div>
          <div className={styles.footer__socials}>
            <p>Ищите нас и в других соцсетях @yeahub_it</p>
            <div className={styles.footer__socialLinks}>
              <img src={figmaLogo} alt="figma-logo" />
              <img src={telegramLogo} alt="telegram-logo" />
              <img src={youtubeLogo} alt="youtube-logo" />
              <img src={tiktokLogo} alt="tiktok-logo" />
              <img src={githubLogo} alt="github-logo" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
