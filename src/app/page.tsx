const marks = ["BACKLOG", "EM ANDAMENTO", "ZERADOS"];

export default function Home() {
  return (
    <main className="landing-shell">
      <div className="scanlines" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="GameJournal, início">
          <span className="brand-mark" aria-hidden="true">G<span>J</span></span>
          <span className="brand-name">GAME<span>JOURNAL</span></span>
        </a>
        <nav className="top-nav" aria-label="Navegação principal">
          <a href="#projeto">O PROJETO</a>
          <a href="#sinal">SINAL</a>
        </nav>
        <div className="top-status"><i /> SISTEMA EM CONSTRUÇÃO</div>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy" id="projeto">
          <p className="eyebrow"><span>TRANSMISSÃO 001</span><b>///</b> DIÁRIO DE BORDO GAMER</p>
          <h1 id="hero-title">O jogo<br />não acaba<br />quando <em>a tela<br className="mobile-break" /> apaga.</em></h1>
          <p className="hero-description">Uma central para guardar suas jornadas, organizar o backlog e lembrar de cada mundo que já atravessou.</p>
          <a className="signal-link" href="#sinal">
            <span className="signal-icon" aria-hidden="true">↓</span>
            <span>ACOMPANHE A CONSTRUÇÃO</span>
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="neon-core"><span>GJ</span></div>
          <div className="art-cross cross-one" />
          <div className="art-cross cross-two" />
          <div className="art-label label-top">MEMÓRIA<br />DE JOGO</div>
          <div className="art-label label-bottom">SAVE YOUR<br />OWN STORY</div>
          <div className="art-index">01 <span>/</span> 04</div>
        </div>

        <div className="hero-meta" aria-label="Categorias da sua biblioteca">
          {marks.map((mark, index) => <span key={mark}><b>0{index + 1}</b>{mark}</span>)}
          <span className="meta-coordinate">23° 32&apos; S&nbsp; / &nbsp;46° 38&apos; W</span>
        </div>
      </section>

      <section className="status-panel" id="sinal" aria-labelledby="status-title">
        <div className="status-heading">
          <p className="eyebrow"><span>STATUS DO SISTEMA</span><b>///</b> FASE 01</p>
          <h2 id="status-title">Construindo<br /><em>o próximo checkpoint.</em></h2>
        </div>
        <div className="status-details">
          <div className="status-live"><i /> TRABALHANDO NO PROJETO</div>
          <p>O GameJournal está sendo preparado. Em breve, um novo lugar para encontrar jogos, montar sua biblioteca e acompanhar cada partida.</p>
          <div className="progress-track" aria-hidden="true"><span /></div>
          <div className="progress-label"><span>CONSTRUÇÃO ATIVA</span><span>SINAL ESTÁVEL</span></div>
        </div>
      </section>

      <footer className="footer">
        <span>GAMEJOURNAL <b>© 2026</b></span>
        <span>FEITO PARA QUEM NUNCA JOGA SÓ UMA.</span>
        <span className="footer-signal"><i /> TRANSMISSÃO ATIVA</span>
      </footer>
    </main>
  );
}
