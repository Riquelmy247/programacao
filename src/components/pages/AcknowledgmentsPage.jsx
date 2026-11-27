import { BookPage } from '../BookPage.jsx';
import styles from './pages.module.css';

export function AcknowledgmentsPage() {
  return (
    <BookPage title="Agradecimentos" folio="4">
      <div className={styles.thanks}>
        <p>
          Hoje, mais do que apresentar um espetáculo, celebramos o poder da arte de transmitir mensagens que
          transformam vidas.
        </p>
        <p>
          <em>A Festa dos Bichos: Da Chuva ao Arco-Íris</em> foi construída com dedicação, carinho, esforço, sonhos e
          muitas mãos. Cada bailarino, professor, família, colaborador e pessoa que esteve nos bastidores fez
          parte desta história.
        </p>
        <p>
          Agradecemos a cada família pela confiança, pelo apoio, pela paciência e por acreditar na dança como
          instrumento de formação, expressão e propósito.
        </p>
        <p>
          Aos nossos bailarinos, que com seus movimentos, sorrisos e dedicação deram vida a cada personagem,
          nosso carinho e admiração. Vocês são parte essencial de tudo isso.
        </p>
        <p>
          A todos que contribuíram de alguma maneira para que este momento acontecesse, nosso sincero
          agradecimento.
        </p>
        <p className={styles.emphasis}>
          E acima de tudo, agradecemos a Deus, que nos sustenta, nos inspira e nos permite transformar a
          dança em instrumento de louvor, amor e mensagem.
        </p>
        <p>
          Que esta história não termine quando as cortinas se fecharem, mas que a mensagem de esperança,
          graça e salvação permaneça em cada coração.
        </p>
        <blockquote>
          <p>
            “Porque Deus amou o mundo de tal maneira que deu o Seu Filho unigênito, para que todo aquele que
            nele crê não pereça, mas tenha a vida eterna.”
          </p>
          <cite>João 3:16</cite>
        </blockquote>
      </div>
    </BookPage>
  );
}
