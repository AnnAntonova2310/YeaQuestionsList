import styles from './CodeBlock.module.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

type CodeBlockPropsType = {
  code: string;
};

export function CodeBlock({ code }: CodeBlockPropsType) {
  return (
      <SyntaxHighlighter language="javascript" style={vscDarkPlus} showLineNumbers className={styles.codeBlock__code}>
        {code}
      </SyntaxHighlighter>
  );
}
