import { EM_EMOTIONS, WH_CX, WH_CY, WH_R } from '../data';

export function drawWheelSVG(svgEl, vals, interactive, onSegmentClick, labelMap) {
  if (!svgEl) return;
  const prevCleanup = svgEl._wheelCleanup;
  if (prevCleanup) prevCleanup();
  svgEl._wheelCleanup = null;
  const cx = WH_CX,
    cy = WH_CY,
    R = WH_R,
    n = EM_EMOTIONS.length;
  let h = '';

  const deg = (i) => ((i * 360) / n - 90) * (Math.PI / 180);
  const px = (r, a) => (cx + r * Math.cos(a)).toFixed(2);
  const py = (r, a) => (cy + r * Math.sin(a)).toFixed(2);

  EM_EMOTIONS.forEach((em, i) => {
    const a1 = deg(i),
      a2 = deg(i + 1);
    const click = interactive && onSegmentClick ? `data-seg="${i}"` : '';
    h += `<path d="M${cx},${cy} L${px(R, a1)},${py(R, a1)} A${R},${R} 0 0,1 ${px(R, a2)},${py(R, a2)} Z" fill="${em.bg}" ${click} style="cursor:${interactive ? 'pointer' : 'default'}"/>`;
  });

  EM_EMOTIONS.forEach((em, i) => {
    const score = Math.max(0, Math.min(10, vals[em.key] || 0));
    if (score <= 0) return;
    const sr = (score / 10) * R;
    const a1 = deg(i),
      a2 = deg(i + 1);
    const click = interactive && onSegmentClick ? `data-seg="${i}"` : '';
    h += `<path d="M${cx},${cy} L${px(sr, a1)},${py(sr, a1)} A${sr.toFixed(2)},${sr.toFixed(2)} 0 0,1 ${px(sr, a2)},${py(sr, a2)} Z" fill="${em.color}bb" ${click} style="cursor:${interactive ? 'pointer' : 'default'}"/>`;
  });

  for (let j = 1; j <= 10; j++) {
    const r = (j / 10) * R;
    const dash = j < 10 ? ' stroke-dasharray="3,3"' : '';
    h += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="${j === 10 ? 1.5 : 0.7}"${dash}/>`;
  }

  for (let i = 0; i < n; i++) {
    const a = deg(i);
    h += `<line x1="${cx}" y1="${cy}" x2="${px(R, a)}" y2="${py(R, a)}" stroke="rgba(255,255,255,0.9)" stroke-width="1.5"/>`;
  }

  EM_EMOTIONS.forEach((em, i) => {
    const midA = deg(i + 0.5);
    for (let j = 1; j <= 10; j++) {
      const r = (j / 10) * R;
      h += `<circle cx="${px(r, midA)}" cy="${py(r, midA)}" r="2.2" fill="rgba(60,60,60,0.45)" stroke="rgba(255,255,255,0.55)" stroke-width="0.5"/>`;
    }
  });

  EM_EMOTIONS.forEach((em, i) => {
    const score = vals[em.key] || 0;
    if (score <= 0) return;
    const midA = deg(i + 0.5);
    const sr = (score / 10) * R;
    h += `<circle cx="${px(sr, midA)}" cy="${py(sr, midA)}" r="6" fill="rgba(20,20,20,0.88)" stroke="white" stroke-width="2"/>`;
  });

  for (let j = 1; j <= 10; j++) {
    const r = (j / 10) * R;
    const nx = (cx + r * Math.cos(deg(0)) + 4).toFixed(2);
    const ny = (cy + r * Math.sin(deg(0))).toFixed(2);
    h += `<text x="${nx}" y="${ny}" font-size="8" fill="rgba(70,70,70,0.75)" dominant-baseline="middle">${j}</text>`;
  }

  EM_EMOTIONS.forEach((em, i) => {
    const midA = deg(i + 0.5);
    const lr = R + 23;
    const lx = (cx + lr * Math.cos(midA)).toFixed(2);
    const ly = (cy + lr * Math.sin(midA)).toFixed(2);
    const cosA = Math.cos(midA);
    const anchor = cosA > 0.2 ? 'start' : cosA < -0.2 ? 'end' : 'middle';
    h += `<text x="${lx}" y="${(parseFloat(ly) - 6).toFixed(2)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="13">${em.emoji}</text>`;
    const displayLabel = (labelMap && labelMap[em.key]) || em.label;
    h += `<text x="${lx}" y="${(parseFloat(ly) + 8).toFixed(2)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="8.5" font-weight="600" fill="var(--text2)">${displayLabel}</text>`;
  });

  svgEl.innerHTML = h;

  if (interactive && onSegmentClick) {
    const handler = (e) => {
      const path = e.target.closest('[data-seg]');
      if (!path) return;
      e.stopPropagation();
      const segIdx = parseInt(path.getAttribute('data-seg'), 10);
      const rect = svgEl.getBoundingClientRect();
      const pxVal = ((e.clientX - rect.left) / rect.width) * 460;
      const pyVal = ((e.clientY - rect.top) / rect.height) * 460;
      const dist = Math.sqrt((pxVal - WH_CX) ** 2 + (pyVal - WH_CY) ** 2);
      const score = Math.max(1, Math.min(10, Math.round((dist / WH_R) * 10)));
      onSegmentClick(segIdx, score);
    };
    svgEl.addEventListener('click', handler);
    svgEl._wheelCleanup = () => svgEl.removeEventListener('click', handler);
  }
}
