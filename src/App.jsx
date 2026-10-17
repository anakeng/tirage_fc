import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleHelp, Copy, Filter, KeyRound, RotateCcw, Search, Shuffle, Sparkles, Trophy, X } from 'lucide-react';
import { competitions, conditionTypes } from './competitions.js';
import { DRAW_PHASES, startSequentialDraw } from './drawAnimation.js';
import PromoDialog, { promoThemeStyle } from './PromoDialog.jsx';
import { getPromoFromUrl } from './promoSelection.js';
import { formatDrawsForCopy, generateDraws } from './predictions.js';
import verifiedLogo from './assets/logo-verifie.svg';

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

function DrawCard({ draw, index, entering = false }) {
  return (
    <article id={`draw-card-${index}`} className={`draw-card ${index === 1 ? 'draw-card-featured' : ''} ${entering ? 'draw-card-enter' : ''}`}>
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
            <small>{draw.competition.variant || (draw.competition.season ? `${draw.competition.teams.length} clubs · ${draw.competition.season}` : `${draw.competition.teams.length} équipes d’exemple`)}</small>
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

      </div>
    </article>
  );
}

function DrawProgressCard({ index, stage }) {
  const values = [
    stage.preview.competition?.name || 'Recherche en cours',
    stage.preview.home && stage.preview.away ? `${stage.preview.home}  ·  ${stage.preview.away}` : 'À venir',
    stage.preview.condition || 'À venir',
  ];

  return (
    <article id={`draw-card-${index}`} className="draw-card draw-progress-card" aria-label={`Événement ${index + 1}, recherche de ${DRAW_PHASES[stage.phaseIndex].label.toLowerCase()}`}>
      <div className="progress-card-top"><span>TIRAGE <b>0{index + 1}</b></span><span className="progress-live"><span /> EN DIRECT</span></div>
      <div className="progress-card-head"><span className="progress-orbit"><Shuffle size={24} /></span><div><small>ÉTAPE 0{stage.phaseIndex + 1} / 03</small><h3>{DRAW_PHASES[stage.phaseIndex].label}</h3></div></div>
      <div className="phase-list">
        {DRAW_PHASES.map((phase, phaseIndex) => {
          const state = phaseIndex < stage.phaseIndex ? 'done' : phaseIndex === stage.phaseIndex ? 'current' : 'future';
          return <div className={`phase-row phase-${state} ${state === 'current' && stage.locked ? 'phase-locked' : ''}`} key={phase.id}>
            <span className="phase-index">0{phaseIndex + 1}</span>
            <div><small>{phase.label.toUpperCase()}</small><strong key={`${phase.id}-${values[phaseIndex]}`}>{values[phaseIndex]}</strong></div>
            <span className="phase-indicator">{state === 'done' || (state === 'current' && stage.locked) ? <Check size={17} /> : <span />}</span>
          </div>;
        })}
      </div>
      <div className="progress-card-bottom"><div className="progress-meter"><span style={{ width: `${stage.progress * 100}%` }} /></div><span>Le résultat se dévoile juste après</span></div>
    </article>
  );
}

function DrawPendingCard({ index }) {
  return <article id={`draw-card-${index}`} className="draw-card draw-pending-card" aria-label={`Événement ${index + 1} en attente`}>
    <div className="pending-top">TIRAGE <b>0{index + 1}</b><span>EN ATTENTE</span></div>
    <div className="pending-center"><span className="pending-orbit"><Shuffle size={28} /></span><strong>À suivre</strong><p>Le tirage démarre après l’événement précédent.</p></div>
    <div className="pending-bottom">COMPÉTITION <span>→</span> ADVERSAIRES <span>→</span> CONDITION</div>
  </article>;
}

function App() {
  const [promo, setPromo] = useState(() => getPromoFromUrl(typeof window === 'undefined' ? null : window.location?.href));
  const [isPromoOpen, setPromoOpen] = useState(false);
  const [activeIds, setActiveIds] = useState(getInitialIds);
  const [draws, setDraws] = useState(() => generateDraws(competitions));
  const [isDrawing, setIsDrawing] = useState(false);
  const [stage, setStage] = useState(null);
  const [revealedDraws, setRevealedDraws] = useState([]);
  const [drawNumber, setDrawNumber] = useState(1);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Toutes');
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const startTimerRef = useRef(null);
  const cancelAnimationRef = useRef(null);
  const runningRef = useRef(false);
  const lastScrolledCardRef = useRef(-1);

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

  useEffect(() => {
    const updatePromo = () => setPromo(getPromoFromUrl(window.location.href));
    window.addEventListener('popstate', updatePromo);
    window.addEventListener('hashchange', updatePromo);
    return () => {
      window.removeEventListener('popstate', updatePromo);
      window.removeEventListener('hashchange', updatePromo);
    };
  }, []);

  useEffect(() => () => {
    window.clearTimeout(startTimerRef.current);
    cancelAnimationRef.current?.();
  }, []);

  function launchDraw() {
    if (runningRef.current || activeCompetitions.length === 0) return;
    runningRef.current = true;
    lastScrolledCardRef.current = -1;
    const nextDraws = generateDraws(activeCompetitions);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.getElementById('tirages');
    const needsScroll = target && target.getBoundingClientRect().top > window.innerHeight * .35;
    if (needsScroll) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    setCopied(false);
    setIsDrawing(true);
    setStage(null);
    setRevealedDraws([]);
    startTimerRef.current = window.setTimeout(() => {
      cancelAnimationRef.current = startSequentialDraw({
        draws: nextDraws,
        activeCompetitions,
        timings: reducedMotion ? { tickMs: 10000 } : {},
        onStep: (nextStage) => {
          setStage(nextStage);
          if (nextStage.phaseIndex === 0 && nextStage.cardIndex > 0 && lastScrolledCardRef.current !== nextStage.cardIndex && window.matchMedia('(max-width: 800px)').matches) {
            lastScrolledCardRef.current = nextStage.cardIndex;
            window.setTimeout(() => document.getElementById(`draw-card-${nextStage.cardIndex}`)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' }), 50);
          }
        },
        onReveal: (index, draw) => setRevealedDraws((current) => {
          const next = [...current];
          next[index] = draw;
          return next;
        }),
        onFinish: () => {
          setDraws(nextDraws);
          setDrawNumber((number) => number + 1);
          setIsDrawing(false);
          setStage(null);
          runningRef.current = false;
          cancelAnimationRef.current = null;
        },
      });
    }, needsScroll && !reducedMotion ? 360 : 0);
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
    <div id="top" className="site-shell" style={promoThemeStyle(promo)}>
      <header className="site-header page-wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#tirages">Les tirages</a>
          <a href="#competitions">Compétitions</a>
          <a href="#conditions">Conditions</a>
        </nav>
        <img className="header-verified-logo" src={verifiedLogo} alt="Emblème bleu avec une coche blanche" width="50" height="50" />
      </header>

      <main>
        <section className="hero page-wrap" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-light hero-light-one" aria-hidden="true" />
          <div className="hero-light hero-light-two" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow"><Sparkles size={15} /> LE STUDIO DES MATCHS VIRTUELS <span>— 01 / 03</span></p>
            <h1 id="hero-title">Trois tirages.<br /><em>Un seul clic.</em></h1>
            <p className="hero-description">Pour chaque événement, le programme cherche une compétition, révèle deux adversaires, puis tire une condition. Le trio se construit sous tes yeux.</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={launchDraw} disabled={isDrawing || activeCompetitions.length === 0}>
                <span className="button-icon"><Shuffle size={20} strokeWidth={2.4} /></span>
                {isDrawing ? 'Tirage en cours…' : 'Lancer 3 tirages'}
                <ArrowRight size={20} aria-hidden="true" />
              </button>
              <a className="text-link" href="#competitions">Voir les compétitions <ArrowDown size={17} /></a>
            </div>
            <button className="activation-trigger" type="button" onClick={() => setPromoOpen(true)} aria-haspopup="dialog">
              <span className="activation-trigger-icon"><KeyRound size={18} /></span>
              <span>COMMENT ACTIVER SON COMPTE</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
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
            <div><p className="section-kicker"><span>01</span> / LE TIRAGE</p><h2 id="draws-title">Tes trois sélections<span className="heading-star">✳</span></h2><p>Compétition → adversaires → condition, un événement après l’autre.</p></div>
            <div className="draw-count"><span>SESSION ACTUELLE</span><strong>#{String(drawNumber).padStart(3, '0')}</strong></div>
          </div>

          {activeCompetitions.length === 0 && <div className="empty-banner" role="status">Active au moins une compétition pour lancer un nouveau tirage.</div>}
          {isDrawing && <div className="draw-sequence" role="status" aria-live="polite"><span className="sequence-beacon" /><strong>{stage ? `Événement ${stage.cardIndex + 1} / 3` : 'Préparation du tirage'}</strong><span>{stage ? `Recherche : ${DRAW_PHASES[stage.phaseIndex].label.toLowerCase()}` : 'Les sélections arrivent…'}</span><div className="sequence-dots">{[0, 1, 2].map((index) => <i key={index} className={stage && index === stage.cardIndex ? 'active' : revealedDraws[index] ? 'done' : ''} />)}</div></div>}
          <div className="draw-grid" aria-live="polite" aria-busy={isDrawing}>
            {[0, 1, 2].map((index) => {
              if (!isDrawing) return draws[index] ? <DrawCard key={draws[index].id} draw={draws[index]} index={index} /> : <DrawPendingCard key={`empty-${index}`} index={index} />;
              if (revealedDraws[index]) return <DrawCard key={revealedDraws[index].id} draw={revealedDraws[index]} index={index} entering />;
              if (stage?.cardIndex === index) return <DrawProgressCard key={`progress-${index}`} index={index} stage={stage} />;
              return <DrawPendingCard key={`pending-${index}`} index={index} />;
            })}
          </div>
          <div className="draw-actions">
            <button type="button" className="secondary-button" onClick={launchDraw} disabled={isDrawing || activeCompetitions.length === 0}><RotateCcw size={17} /> Refaire les 3 tirages</button>
            <button type="button" className="copy-button" onClick={copyDraws} disabled={isDrawing}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'Copié !' : 'Copier les résultats'}</button>
          </div>
        </section>

        <section id="competitions" className="competitions-section" aria-labelledby="competitions-title">
          <div className="page-wrap competitions-inner">
            <div className="section-heading competitions-heading"><div><p className="section-kicker"><span>02</span> / PERSONNALISER</p><h2 id="competitions-title">La rotation des compétitions<span className="heading-star">✳</span></h2><p>Choisis celles qui participent au tirage. Le programme compose les affiches automatiquement.</p></div><div className="active-counter"><span className="active-dot" /> {activeIds.length} / {competitions.length} actives</div></div>

            <div className="competition-toolbar">
              <label className="search-box"><Search size={20} /><span className="sr-only">Rechercher une compétition</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une compétition..." />{query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche"><X size={17} /></button>}</label>
              <div className="filter-wrap"><Filter size={17} /><label htmlFor="category-filter">Catégorie</label><select id="category-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={15} /></div>
              <button type="button" className="all-button" disabled={isDrawing} onClick={() => setActiveIds(activeIds.length === competitions.length ? [] : competitions.map((competition) => competition.id))}>{activeIds.length === competitions.length ? 'Tout désactiver' : 'Tout activer'}</button>
            </div>

            <div className="competition-list">
              {displayedCompetitions.map((competition) => {
                const isActive = activeIds.includes(competition.id);
                return <button key={competition.id} type="button" className={`competition-item ${isActive ? 'is-active' : ''}`} disabled={isDrawing} onClick={() => toggleCompetition(competition.id)} aria-pressed={isActive}>
                  <span className="list-emblem" aria-hidden="true">{competition.emblem}</span><span className="competition-item-name"><strong>{competition.name}</strong><small>{competition.variant ? `${competition.variant} · ` : ''}{competition.season ? `${competition.season} · ` : ''}{competition.teams.length} {competition.category === 'Championnat' ? 'clubs' : 'équipes d’exemple'}</small></span><span className="competition-category">{competition.category}</span><span className="competition-toggle" aria-hidden="true"><span /></span>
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
      {isPromoOpen && <PromoDialog promo={promo} setOpen={setPromoOpen} />}
    </div>
  );
}

export default App;
