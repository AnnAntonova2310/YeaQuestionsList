import styles from './Button.module.css';

type ButtonType = {
  name: string;
  className: string;
  callback: () => void;
};

export function Button(props: ButtonType) {
  return (
    <button className={`${styles.button} ${styles[props.className]}`} onClick={props.callback}>
      {props.name}
    </button>
  );
}
