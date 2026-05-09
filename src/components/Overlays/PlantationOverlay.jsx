import { useRef, useEffect } from 'react';
import Overlay from './Overlay';
import { useLeaves } from '../../hooks/useLeaves';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

const COFFEE_COST = 100;

function drawPlants(groupEl, stage) {
  if (!groupEl) return;
  const xs = [40, 90, 150, 210, 262];
  const numPlants = Math.min(1 + Math.floor(stage / 2.5), 5);
  let html = '';

  for (let i = 0; i < numPlants; i++) {
    const x = xs[i];
    const h = 14 + stage * 7;
    const lr = 5 + stage * 1.6;
    const op = 0.7 + (i % 2 === 0 ? 0.25 : 0);
    html += `<line x1="${x}" y1="140" x2="${x}" y2="${140 - h}" stroke="#3a6a28" stroke-width="3" opacity="${op}"/>`;
    html += `<ellipse cx="${x}" cy="${140 - h}" rx="${lr}" ry="${lr * 0.8}" fill="#4caf50" opacity="${op}"/>`;
    if (stage >= 2) {
      html += `<ellipse cx="${x - lr * 0.9}" cy="${140 - h * 0.65}" rx="${lr * 0.7}" ry="${lr * 0.4}" fill="#66bb6a" transform="rotate(-30,${x - lr * 0.9},${140 - h * 0.65})" opacity="${op}"/>`;
      html += `<ellipse cx="${x + lr * 0.9}" cy="${140 - h * 0.65}" rx="${lr * 0.7}" ry="${lr * 0.4}" fill="#66bb6a" transform="rotate(30,${x + lr * 0.9},${140 - h * 0.65})" opacity="${op}"/>`;
    }
    if (stage >= 5) {
      html += `<ellipse cx="${x - lr}" cy="${140 - h * 0.35}" rx="${lr * 0.65}" ry="${lr * 0.38}" fill="#81c784" transform="rotate(-45,${x - lr},${140 - h * 0.35})" opacity="${op * 0.85}"/>`;
      html += `<ellipse cx="${x + lr}" cy="${140 - h * 0.35}" rx="${lr * 0.65}" ry="${lr * 0.38}" fill="#81c784" transform="rotate(45,${x + lr},${140 - h * 0.35})" opacity="${op * 0.85}"/>`;
    }
    if (stage >= 8) {
      html += `<ellipse cx="${x}" cy="${140 - h * 0.45}" rx="${lr * 0.5}" ry="${lr * 0.9}" fill="#4caf50" opacity="${op * 0.7}"/>`;
    }
  }
  if (stage >= 3) {
    [{ cx: 65, cy: 115, dur: '2.1s' }, { cx: 195, cy: 95, dur: '1.6s' }, { cx: 130, cy: 105, dur: '2.6s' }]
      .slice(0, Math.ceil((stage - 2) / 3))
      .forEach((ff) => {
        html += `<circle cx="${ff.cx}" cy="${ff.cy}" r="2" fill="#ccff66" opacity=".8"><animate attributeName="opacity" values=".8;.15;.8" dur="${ff.dur}" repeatCount="indefinite"/></circle>`;
      });
  }
  groupEl.innerHTML = html;
}

export default function PlantationOverlay() {
  const { isOpen, close } = useOverlay('plantation');
  const { leaves, redeemCoffee, canRedeemCoffee } = useLeaves();
  const { t } = useLanguage();
  const groupRef = useRef(null);

  const pct = Math.min((leaves / 300) * 100, 100);
  const stage = Math.min(Math.floor(leaves / 25), 12);
  const msgs = t('plantation.msgs');
  const msg = msgs[Math.min(stage, msgs.length - 1)];

  useEffect(() => {
    if (isOpen && groupRef.current) drawPlants(groupRef.current, stage);
  }, [isOpen, stage]);

  return (
    <Overlay open={isOpen} onClose={close} centered className="plantation-overlay">
      <div className="pl-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="pl-header">
          <h2>{t('plantation.title')}</h2>
          <button type="button" className="pl-close" onClick={close}>✕</button>
        </div>
        <svg className="plant-svg" viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="180" fill="#091a0c" />
          <circle cx="30" cy="18" r="1.5" fill="white" opacity=".7" />
          <circle cx="80" cy="10" r="1" fill="white" opacity=".5" />
          <circle cx="140" cy="25" r="2" fill="white" opacity=".6" />
          <circle cx="200" cy="12" r="1.5" fill="white" opacity=".7" />
          <circle cx="255" cy="30" r="1" fill="white" opacity=".5" />
          <circle cx="270" cy="10" r="2" fill="white" opacity=".6" />
          <circle cx="260" cy="22" r="14" fill="#d4e8d0" opacity=".85" />
          <circle cx="265" cy="18" r="10" fill="#091a0c" />
          <rect y="140" width="300" height="40" fill="#1a3a1a" />
          <path d="M0 140 Q50 135 100 140 Q150 145 200 140 Q250 135 300 140" stroke="#2d5a2d" strokeWidth="2" fill="none" />
          <g ref={groupRef} />
        </svg>
        <div className="pl-prog">
          <div className="pl-prog-lbl">
            <span>{t('plantation.leavesCollected')}</span>
            <span>{leaves} / 300 🍃</span>
          </div>
          <div className="pl-prog-track">
            <div className="pl-prog-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="pl-msg">{msg}</div>
        </div>
        <div className={`coffee-invite ${canRedeemCoffee ? 'show' : ''}`}>
          <div style={{ fontSize: 34, marginBottom: 6 }}>☕</div>
          <h3>{t('plantation.freeCoffee')}</h3>
          <p>{t('plantation.freeCoffeeDesc')}</p>
          <button
            type="button"
            onClick={redeemCoffee}
            disabled={!canRedeemCoffee}
            style={{ marginTop: 14, width: '100%', padding: 13, background: '#4caf50', color: '#fff', border: 'none', borderRadius: 13, fontSize: 15, fontWeight: 800, cursor: canRedeemCoffee ? 'pointer' : 'default', letterSpacing: 0.3, opacity: canRedeemCoffee ? 1 : 0.55 }}
          >
            {t('plantation.getCoffee')} <span style={{ fontSize: 12, opacity: 0.85 }}>(-{COFFEE_COST} 🍃)</span>
          </button>
        </div>
        <button type="button" className="pl-back" onClick={close}>{t('plantation.backToApp')}</button>
      </div>
    </Overlay>
  );
}
