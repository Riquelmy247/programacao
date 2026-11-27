import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

export function SynopsisPage() {
  return (
    <BookPage title="Sinopse" folio="2">
      <div className={styles.synopsis}>
        <p>
          Em um mundo onde a humanidade havia se afastado do amor, da obediência e dos caminhos de
          Deus, a criação testemunhava os efeitos do pecado e da maldade. Mas, em meio a esse cenário, o
          Senhor ainda tinha um plano de preservação, esperança e salvação.
        </p>
        <p>
          Por meio da história de Noé e da construção da arca, somos convidados a enxergar a narrativa do
          dilúvio pelos olhos dos animais, criaturas grandes e pequenas que, guiadas pelo chamado do Criador,
          encontram um lugar de abrigo em meio à tempestade.
        </p>
        <p>
          Entre movimentos, música, cores e emoção, <em>A Festa dos Bichos: Da Chuva ao Arco-Íris</em> nos conduz
          por uma jornada que revela a justiça, a fidelidade e o amor de Deus. E, para além do arco-íris, essa
          história nos aponta para a maior promessa de todas: Jesus Cristo, a verdadeira esperança e salvação.
        </p>
      </div>
    </BookPage>
  );
}
