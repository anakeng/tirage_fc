import { conditionTypes } from './competitions.js';

export const DRAW_PHASES = [
  { id: 'competition', label: 'Compétition', duration: 3300 },
  { id: 'opponents', label: 'Adversaires', duration: 3400 },
  { id: 'condition', label: 'Condition', duration: 3300 },
];

export const DRAW_LOCK_MS = 250;

const randomItem = (items, rng) => items[Math.floor(rng() * items.length)];

function randomOpponents(teams, rng) {
  const homeIndex = Math.floor(rng() * teams.length);
  let awayIndex = Math.floor(rng() * (teams.length - 1));
  if (awayIndex >= homeIndex) awayIndex += 1;
  return [teams[homeIndex], teams[awayIndex]];
}

export function makeStagePreview(draw, activeCompetitions, phaseIndex, locked = false, rng = Math.random) {
  const competition = phaseIndex === 0 && !locked ? randomItem(activeCompetitions, rng) : draw.competition;
  const [home, away] = phaseIndex === 0
    ? [null, null]
    : phaseIndex === 1 && !locked
      ? randomOpponents(draw.competition.teams, rng)
      : [draw.home, draw.away];
  const condition = phaseIndex < 2
    ? null
    : phaseIndex === 2 && !locked
      ? randomItem(conditionTypes, rng).label
      : draw.condition;
  return { competition, home, away, condition };
}

export function startSequentialDraw({ draws, activeCompetitions, onStep, onReveal, onFinish, scheduler = globalThis, rng = Math.random, timings = {} }) {
  let timeoutId;
  let intervalId;
  let cancelled = false;
  const durationFor = (phaseIndex) => timings.phaseDurations?.[phaseIndex] ?? DRAW_PHASES[phaseIndex].duration;
  const tickMs = timings.tickMs ?? 160;
  const lockMs = timings.lockMs ?? DRAW_LOCK_MS;
  const gapMs = timings.gapMs ?? 200;

  function runPhase(cardIndex, phaseIndex) {
    if (cancelled) return;
    const draw = draws[cardIndex];
    const phaseDuration = durationFor(phaseIndex);
    const phaseStart = Date.now();
    const tick = () => onStep({
      cardIndex,
      phaseIndex,
      locked: false,
      progress: (phaseIndex + Math.min(1, (Date.now() - phaseStart) / phaseDuration)) / DRAW_PHASES.length,
      preview: makeStagePreview(draw, activeCompetitions, phaseIndex, false, rng),
    });
    tick();
    intervalId = scheduler.setInterval(tick, tickMs);
    timeoutId = scheduler.setTimeout(() => {
      scheduler.clearInterval(intervalId);
      if (cancelled) return;
      onStep({ cardIndex, phaseIndex, locked: true, progress: (phaseIndex + 1) / DRAW_PHASES.length, preview: makeStagePreview(draw, activeCompetitions, phaseIndex, true, rng) });
      timeoutId = scheduler.setTimeout(() => {
        if (cancelled) return;
        if (phaseIndex < DRAW_PHASES.length - 1) {
          runPhase(cardIndex, phaseIndex + 1);
          return;
        }
        onReveal(cardIndex, draw);
        timeoutId = scheduler.setTimeout(() => {
          if (cancelled) return;
          if (cardIndex < draws.length - 1) runPhase(cardIndex + 1, 0);
          else onFinish();
        }, gapMs);
      }, lockMs);
    }, phaseDuration);
  }

  if (draws.length) runPhase(0, 0);
  else onFinish();

  return () => {
    cancelled = true;
    scheduler.clearTimeout(timeoutId);
    scheduler.clearInterval(intervalId);
  };
}
