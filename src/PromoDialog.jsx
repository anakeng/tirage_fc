import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, Copy, ExternalLink, KeyRound, Wallet, X } from 'lucide-react';

export function promoThemeStyle(promo) {
  return {
    '--promo-primary': promo.colors.primary,
    '--promo-primary-dark': promo.colors.primaryDark,
    '--promo-accent': promo.colors.accent,
    '--promo-glow-one': promo.colors.glow1,
    '--promo-glow-two': promo.colors.glow2,
    '--promo-success': promo.colors.success,
  };
}

export default function PromoDialog({ promo, setOpen }) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;

      const focusable = [...dialogRef.current.querySelectorAll('button, a[href]')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [setOpen]);

  useEffect(() => setCopied(false), [promo.code]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return createPortal(
    <div className="promo-backdrop" style={promoThemeStyle(promo)} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section ref={dialogRef} className="promo-dialog" role="dialog" aria-modal="true" aria-labelledby="promo-dialog-title" aria-describedby="promo-dialog-description">
        <div className="promo-dialog-glow" aria-hidden="true" />
        <div className="promo-dialog-top">
          <span className="promo-overline"><span /> GUIDE D’ACTIVATION · 1XBET</span>
          <button ref={closeRef} className="promo-close" type="button" onClick={() => setOpen(false)} aria-label="Fermer la fenêtre"><X size={19} /></button>
        </div>

        <div className="promo-dialog-intro">
          <span className="promo-symbol"><KeyRound size={25} strokeWidth={1.9} /></span>
          <div>
            <p className="promo-step-eyebrow">VOTRE ACCÈS EN 2 ÉTAPES</p>
            <h2 id="promo-dialog-title">Comment activer<br /><em>votre compte ?</em></h2>
            <p id="promo-dialog-description">Pour démarrer sur 1xBet, inscrivez-vous avec le code promo ci-dessous, puis rechargez votre compte d’au moins 5 000 FCFA.</p>
          </div>
        </div>

        <div className="promo-steps">
          <div className="promo-step">
            <span className="promo-step-number">01</span>
            <div className="promo-step-body">
              <strong>Inscrivez-vous avec votre code</strong>
              <p>Renseignez ce code promo pendant votre inscription sur 1xBet.</p>
              <div className="promo-code-row">
                <span className="promo-code-label">CODE PROMO</span>
                <strong>{promo.code}</strong>
                <button type="button" onClick={copyCode} aria-label={copied ? 'Code promo copié' : `Copier le code promo ${promo.code}`} title={copied ? 'Code copié' : 'Copier le code'}>{copied ? <Check size={19} /> : <Copy size={19} />}</button>
              </div>
              {copied && <span className="promo-copied" role="status">Code copié, prêt à être utilisé.</span>}
            </div>
          </div>

          <div className="promo-step">
            <span className="promo-step-number">02</span>
            <div className="promo-step-body">
              <strong>Rechargez votre compte</strong>
              <p>Effectuez ensuite un premier dépôt d’au moins <b>5 000 FCFA</b>.</p>
              <span className="promo-deposit"><Wallet size={18} /> 5 000 FCFA minimum</span>
            </div>
          </div>
        </div>

        <a className="promo-register" href={promo.affiliateLink} target="_blank" rel="sponsored noopener noreferrer">
          <span>Ouvrir 1xBet pour s’inscrire</span><ArrowRight size={20} /><ExternalLink size={16} className="promo-external-icon" />
        </a>
      </section>
    </div>,
    document.body,
  );
}
