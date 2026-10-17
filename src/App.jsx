import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleHelp, Copy, Filter, RotateCcw, Search, ShieldCheck, Shuffle, Sparkles, Trophy, X } from 'lucide-react';
import { competitions, conditionTypes } from './competitions.js';
import { formatDrawsForCopy, generateDraws } from './predictions.js';

const STORAGE_KEY = 'tirage-fc-active-competitions-v1';

function getInitialIds() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      const validIds = new Set(competitions.map((competition) => competition.id));
      return saved.filter((id) => validIds.has(id));
    }
  } catch {
    // Le navigateur peut refuser le stockage local ; les compétitions restent disponibles.
  }
  return competitions.map((competition) => competition.id);
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Tirage FC, retour en haut">
      <span className="brand-mark"><span className="brand-mark-line" />TF<span className="brand-mark-dot" /></span>
      <span className="brand-copy">TIRAGE<span>FC</span><small>STUDIO DE PRONOSTICS</small></span>
    </a>
  );
}

function DrawCard({ draw, index, isDrawing }) {
  return (
    <article className={`draw-card ${index === 1 ? 'draw-card-featured' : ''} ${isDrawing ? 'is-drawing' : ''}`} style={{ '--card-index': index }}>
      <div className="draw-card-loading" aria-hidden={!isDrawing}>
        <span className="loading-orbit"><Shuffle size={26} strokeWidth={1.8} /></span>
        <span>SÉLECTION EN COURS</span>
      </div>
      <div className="draw-card-content">
        <div className="card-head">
          <span className="card-number">TIRAGE <b>0{index + 1}</b></span>
          <span className="card-type">{draw.short}</span>
        </div>

        <div className="competition-line">
          <span className="competition-emblem" aria-hidden="true">{draw.competition.emblem}</span>
          <div>
            <span className="micro-label">COMPÉTITION</span>
            <p>{draw.competition.name}</p>
            {draw.competition.variant && <small>{draw.competition.variant}</small>}
          </div>
        </div>

        <div className="match-up">
          <div className="team-row"><span className="team-number">01</span><strong>{draw.home}</strong></div>
          <span className="versus">VS</span>
          <div className="team-row"><span className="team-number">02</span><strong>{draw.away}</strong></div>
        </div>

        <div className="selection-block">
          <span className="micro-label">CONDITION TIRÉE</span>
          <p>{draw.condition}</p>
          <div className="selection-answer"><span>PRÉDICTION</span><strong>{draw.selection}</strong><ArrowRight size={19} aria-hidden="true" /></div>
        </div>

        <div className="card-footer"><span><span className="footer-dot" /> Rencontre simulée</span><span>Projection <b>{draw.projectedScore}</b></span></div>
      </div>
    </article>
  );
}

function App() {
  const [activeIds, setActiveIds] = useState(getInitialIds);
  const [draws, setDraws] = useState(() => generateDraws(competitions));
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawNumber, setDrawNumber] = useState(1);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Toutes');
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const activeCompetitions = useMemo(() => competitions.filter((competition) => activeIds.includes(competition.id)), [activeIds]);
  const categories = ['Toutes', ...new Set(competitions.map((competition) => competition.category))];
  const visibleCompetitions = competitions.filter((competition) =>
    (filter === 'Toutes' || competition.category === filter) &&
    `${competition.name} ${competition.variant || ''}`.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr').trim()),
  );
  const displayedCompetitions = showAll || query || filter !== 'Toutes' ? visibleCompetitions : visibleCompetitions.slice(0, 8);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activeIds)); } catch { /* Stockage facultatif. */ }
  }, [activeIds]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function launchDraw() {
    if (isDrawing || activeCompetitions.length === 0) return;
    setCopied(false);
    setIsDrawing(true);
    timerRef.current = window.setTimeout(() => {
      setDraws(generateDraws(activeCompetitions));
      setDrawNumber((number) => number + 1);
      setIsDrawing(false);
    }, 1250);
  }

  function toggleCompetition(id) {
    setActiveIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  async function copyDraws() {
    try {
      await navigator.clipboard.writeText(formatDrawsForCopy(draws));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div id="top" className="site-shell">
      <header className="site-header page-wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#tirages">Les tirages</a>
          <a href="#competitions">Compétitions</a>
          <a href="#conditions">Conditions</a>
        </nav>
        <span className="demo-pill"><span /> MODE DÉMO</span>
      </header>

      <main>
        <section className="hero page-wrap" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-light hero-light-one" aria-hidden="true" />
          <div className="hero-light hero-light-two" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow"><Sparkles size={15} /> LE STUDIO DES MATCHS VIRTUELS <span>— 01 / 03</span></p>
            <h1 id="hero-title">Trois tirages.<br /><em>Un seul clic.</em></h1>
            <p className="hero-description">Le programme choisit les compétitions, compose les affiches et tire des conditions cohérentes avec ses scores simulés. Ton prochain trio de pronostics est prêt.</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={launchDraw} disabled={isDrawing || activeCompetitions.length === 0}>
                <span className="button-icon"><Shuffle size={20} strokeWidth={2.4} /></span>
                {isDrawing ? 'Tirage en cours…' : 'Lancer 3 tirages'}
                <ArrowRight size={20} aria-hidden="true" />
              </button>
              <a className="text-link" href="#competitions">Voir les compétitions <ArrowDown size={17} /></a>
            </div>
            <div className="hero-trust"><ShieldCheck size={17} /><span>Prédictions de démonstration · aucun résultat garanti</span></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-ring ring-one" /><div className="visual-ring ring-two" /><div className="visual-ring ring-three" />
            <div className="visual-center"><div className="visual-center-top">TIRAGE FC</div><div className="visual-score">01<span>:</span>02</div><div className="visual-center-bottom"><span className="live-dot" /> DRAWS IN MOTION</div></div>
            <div className="floating-chip chip-one"><span>01</span> 1X2 <b>↗</b></div>
            <div className="floating-chip chip-two"><span>02</span> +2,5 BUTS <b>↗</b></div>
            <div className="floating-chip chip-three"><span>03</span> SCORE EXACT <b>↗</b></div>
          </div>
          <div className="hero-bottom"><span>SCROLL POUR EXPLORER</span><span className="hero-bottom-line" /><span>FC / FIFA / PENALTY</span></div>
        </section>

        <section className="stats page-wrap" aria-label="Vue d’ensemble">
          <div className="stat"><strong>{competitions.length.toString().padStart(2, '0')}</strong><span>COMPÉTITIONS<br />DANS LA ROTATION</span></div>
          <div className="stat"><strong>{conditionTypes.length.toString().padStart(2, '0')}</strong><span>TYPES DE<br />CONDITIONS</span></div>
          <div className="stat"><strong>03</strong><span>PRONOSTICS<br />PAR TIRAGE</span></div>
          <div className="stats-note"><span className="stats-note-mark">✳</span><p>Chaque nouveau tirage mélange <b>matchs et conditions</b> parmi les compétitions activées.</p></div>
        </section>

        <section id="tirages" className="draw-section page-wrap" aria-labelledby="draws-title">
          <div className="section-heading">
            <div><p className="section-kicker"><span>01</span> / LE TIRAGE</p><h2 id="draws-title">Tes trois sélections<span className="heading-star">✳</span></h2><p>Trois affiches. Trois conditions. Un tirage renouvelable à tout moment.</p></div>
            <div className="draw-count"><span>SESSION ACTUELLE</span><strong>#{String(drawNumber).padStart(3, '0')}</strong></div>
          </div>

          {activeCompetitions.length === 0 && <div className="empty-banner" role="status">Active au moins une compétition pour lancer un nouveau tirage.</div>}
          <div className="draw-grid" aria-live="polite" aria-busy={isDrawing}>
            {draws.map((draw, index) => <DrawCard key={draw.id} draw={draw} index={index} isDrawing={isDrawing} />)}
          </div>
          <div className="draw-actions">
            <button type="button" className="secondary-button" onClick={launchDraw} disabled={isDrawing || activeCompetitions.length === 0}><RotateCcw size={17} /> Refaire les 3 tirages</button>
            <button type="button" className="copy-button" onClick={copyDraws} disabled={isDrawing}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'Copié !' : 'Copier les résultats'}</button>
            <span>Les scores affichés sont des projections simulées.</span>
          </div>
        </section>

        <section id="competitions" className="competitions-section" aria-labelledby="competitions-title">
          <div className="page-wrap competitions-inner">
            <div className="section-heading competitions-heading"><div><p className="section-kicker"><span>02</span> / PERSONNALISER</p><h2 id="competitions-title">La rotation des compétitions<span className="heading-star">✳</span></h2><p>Choisis celles qui participent au tirage. Le programme compose les affiches automatiquement.</p></div><div className="active-counter"><span className="active-dot" /> {activeIds.length} / {competitions.length} actives</div></div>

            <div className="competition-toolbar">
              <label className="search-box"><Search size={20} /><span className="sr-only">Rechercher une compétition</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une compétition..." />{query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche"><X size={17} /></button>}</label>
              <div className="filter-wrap"><Filter size={17} /><label htmlFor="category-filter">Catégorie</label><select id="category-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={15} /></div>
              <button type="button" className="all-button" onClick={() => setActiveIds(activeIds.length === competitions.length ? [] : competitions.map((competition) => competition.id))}>{activeIds.length === competitions.length ? 'Tout désactiver' : 'Tout activer'}</button>
            </div>

            <div className="competition-list">
              {displayedCompetitions.map((competition) => {
                const isActive = activeIds.includes(competition.id);
                return <button key={competition.id} type="button" className={`competition-item ${isActive ? 'is-active' : ''}`} onClick={() => toggleCompetition(competition.id)} aria-pressed={isActive}>
                  <span className="list-emblem" aria-hidden="true">{competition.emblem}</span><span className="competition-item-name"><strong>{competition.name}</strong>{competition.variant && <small>{competition.variant}</small>}</span><span className="competition-category">{competition.category}</span><span className="competition-toggle" aria-hidden="true"><span /></span>
                </button>;
              })}
              {displayedCompetitions.length === 0 && <p className="no-results">Aucune compétition ne correspond à cette recherche.</p>}
            </div>
            {!showAll && !query && filter === 'Toutes' && <button type="button" className="show-more" onClick={() => setShowAll(true)}>Afficher les {competitions.length} compétitions <ArrowDown size={18} /></button>}
            {showAll && !query && filter === 'Toutes' && <button type="button" className="show-more" onClick={() => setShowAll(false)}>Réduire la liste <ChevronDown size={18} className="up-chevron" /></button>}
          </div>
        </section>

        <section id="conditions" className="conditions-section page-wrap" aria-labelledby="conditions-title">
          <div className="section-heading"><div><p className="section-kicker"><span>03</span> / LES CONDITIONS</p><h2 id="conditions-title">Tout peut tomber.<span className="heading-star">✳</span></h2><p>Le tirage varie les marchés et calcule une sélection cohérente pour chacun.</p></div><div className="conditions-icon"><Trophy size={27} strokeWidth={1.5} /></div></div>
          <div className="condition-grid">{conditionTypes.map((condition, index) => <div className="condition-item" key={condition.id}><span>{String(index + 1).padStart(2, '0')}</span><strong>{condition.label}</strong><ArrowRight size={18} /></div>)}</div>
          <div className="info-strip"><CircleHelp size={19} /><p>Mode démo : les compétitions et équipes sont des exemples locaux. Pour produire des prédictions basées sur de vrais matchs, il faudra connecter une source de rencontres et de résultats.</p></div>
        </section>
      </main>

      <footer className="site-footer"><div className="page-wrap footer-inner"><Brand /><span>CONÇU POUR LES TIRAGES FC & FIFA</span><a href="#top">Retour en haut ↑</a></div></footer>
    </div>
  );
}

export default App;
