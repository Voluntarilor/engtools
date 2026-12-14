import { OUTOKUMPU_DIAGRAMS } from './data/outokumpu_diagrams.js';
import { ALFALAVAL_DIAGRAMS } from './data/alfalaval_diagrams.js';

const ALL_DIAGRAMS = [
  ...OUTOKUMPU_DIAGRAMS.map(function(d) {
    return Object.assign({ source: 'Outokumpu', chartType: 'isocorrosion' }, d);
  }),
  ...ALFALAVAL_DIAGRAMS.map(function(d) {
    return Object.assign({ source: 'Alfa Laval', chartType: 'isocorrosion' }, d);
  })
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function interpolateY(points, xVal) {
  if (!points || points.length === 0) return null;
  let result = null;
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    // Skip disconnected segments (e.g., 0-22% and 84-98% H2SO4)
    if (Math.abs(p2.c - p1.c) > 25 && p1.t <= 22 && p2.t <= 22) continue;
    const minX = Math.min(p1.c, p2.c);
    const maxX = Math.max(p1.c, p2.c);
    if (xVal >= minX && xVal <= maxX) {
      if (p2.c === p1.c) {
        result = Math.max(p1.t, p2.t);
      } else {
        const ratio = (xVal - p1.c) / (p2.c - p1.c);
        result = p1.t + ratio * (p2.t - p1.t);
      }
    }
  }
  return result;
}

const ISO_STYLES = [
  '<style>',
    '.iso-filters { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 14px; background: #f8fafc; padding: 12px; border: 1px solid var(--border); border-radius: 8px; }',
    '.iso-select { padding: 9px 10px; border: 1px solid var(--border); border-radius: 6px; font-size: 13.5px; background: #fff; }',
    '.iso-layout { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; align-items: start; }',
    '@media (max-width: 960px) { .iso-layout { grid-template-columns: 1fr; } }',
    '.iso-chart-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 14px; box-shadow: var(--shadow); }',
    '.iso-chart-title { font-size: 15px; font-weight: 700; color: var(--primary); margin-bottom: 4px; }',
    '.iso-chart-sub { font-size: 12px; color: var(--text-muted); margin-bottom: 10px; }',
    '.iso-svg { width: 100%; height: auto; display: block; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; }',
    '.iso-note { margin-top: 10px; padding: 10px; background: #f8fafc; border-left: 3px solid var(--primary); font-size: 12.5px; color: #334155; line-height: 1.5; border-radius: 4px; }',
    '.iso-side-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 14px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 14px; }',
    '.iso-box-title { font-size: 13.5px; font-weight: 700; color: var(--primary); margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }',
    '.iso-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
    '.iso-input-group label { display: block; font-size: 11.5px; font-weight: 600; color: var(--text-muted); margin-bottom: 3px; }',
    '.iso-input-group input { width: 100%; padding: 7px 8px; border: 1px solid var(--border); border-radius: 6px; font-size: 13.5px; }',
    '.iso-legend-list { display: flex; flex-direction: column; gap: 6px; max-height: 240px; overflow-y: auto; }',
    '.iso-leg-item { display: flex; align-items: center; gap: 8px; font-size: 12.5px; cursor: pointer; padding: 4px 6px; border-radius: 5px; border: 1px solid transparent; }',
    '.iso-leg-item:hover { background: #f1f5f9; }',
    '.iso-leg-item.muted { opacity: 0.4; }',
    '.iso-swatch { width: 18px; height: 4px; border-radius: 2px; flex-shrink: 0; }',
    '.iso-eval-list { display: flex; flex-direction: column; gap: 6px; font-size: 12.5px; }',
    '.iso-eval-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px; border-radius: 6px; font-weight: 600; }',
    '.iso-ok { background: #dcfce7; color: #166534; }',
    '.iso-bad { background: #fee2e2; color: #991b1b; }',
    '.iso-unk { background: #f1f5f9; color: #475569; }',
  '</style>'
].join('\n');
export function renderIsocorrosion(container) {
  const sources = ['all'];
  const mediums = ['all'];

  ALL_DIAGRAMS.forEach(function(d) {
    if (sources.indexOf(d.source) === -1) sources.push(d.source);
    if (mediums.indexOf(d.medium) === -1) mediums.push(d.medium);
  });

  const sourceOptions = sources.map(function(s) {
    return '<option value="' + escapeHtml(s) + '">' + (s === 'all' ? 'Все источники (' + ALL_DIAGRAMS.length + ')' : escapeHtml(s)) + '</option>';
  }).join('');

  const mediumOptions = mediums.map(function(m) {
    return '<option value="' + escapeHtml(m) + '">' + (m === 'all' ? 'Все среды' : escapeHtml(m)) + '</option>';
  }).join('');

  container.innerHTML = [
    ISO_STYLES,
    '<div class="iso-filters">',
      '<select id="iso-source" class="iso-select">' + sourceOptions + '</select>',
      '<select id="iso-medium" class="iso-select">' + mediumOptions + '</select>',
      '<select id="iso-diagram" class="iso-select" style="flex:1; min-width:260px; font-weight:600;"></select>',
    '</div>',

    '<div class="iso-layout">',
      '<div class="iso-chart-card">',
        '<div class="iso-chart-title" id="iso-title"></div>',
        '<div class="iso-chart-sub" id="iso-subtitle"></div>',
        '<svg id="iso-svg" class="iso-svg" viewBox="0 0 680 440"></svg>',
        '<div class="iso-note" id="iso-note"></div>',
      '</div>',

      '<div class="iso-side-card">',
        '<div>',
          '<div class="iso-box-title">🎯 Проверка рабочей точки</div>',
          '<div class="iso-inputs">',
            '<div class="iso-input-group">',
              '<label id="iso-x-lbl">Концентрация, %</label>',
              '<input type="number" id="iso-x-val" step="any" placeholder="напр. 20">',
            '</div>',
            '<div class="iso-input-group">',
              '<label id="iso-y-lbl">Температура, °C</label>',
              '<input type="number" id="iso-y-val" step="any" placeholder="напр. 60">',
            '</div>',
          '</div>',
          '<div id="iso-eval-list" class="iso-eval-list" style="margin-top:10px;"></div>',
        '</div>',

        '<div>',
          '<div class="iso-box-title">📈 Кривые на графике (клик — скрыть/показать)</div>',
          '<div id="iso-legend" class="iso-legend-list"></div>',
        '</div>',
      '</div>',
    '</div>'
  ].join('\n');

  const sourceSel = document.getElementById('iso-source');
  const mediumSel = document.getElementById('iso-medium');
  const diagSel = document.getElementById('iso-diagram');
  const titleEl = document.getElementById('iso-title');
  const subEl = document.getElementById('iso-subtitle');
  const noteEl = document.getElementById('iso-note');
  const svgEl = document.getElementById('iso-svg');
  const xLbl = document.getElementById('iso-x-lbl');
  const yLbl = document.getElementById('iso-y-lbl');
  const xInput = document.getElementById('iso-x-val');
  const yInput = document.getElementById('iso-y-val');
  const evalList = document.getElementById('iso-eval-list');
  const legendEl = document.getElementById('iso-legend');

  let currentDiag = ALL_DIAGRAMS[0];
  let hiddenCurves = {};

  function populateDiagramSelect() {
    const src = sourceSel.value;
    const med = mediumSel.value;
    const filtered = ALL_DIAGRAMS.filter(function(d) {
      return (src === 'all' || d.source === src) && (med === 'all' || d.medium === med);
    });

    diagSel.innerHTML = filtered.map(function(d) {
      return '<option value="' + escapeHtml(d.id) + '">[' + escapeHtml(d.source) + '] ' + escapeHtml(d.titleRu || d.title) + '</option>';
    }).join('');

    if (filtered.length > 0) {
      currentDiag = filtered[0];
      hiddenCurves = {};
      resetDefaultInputs();
      drawDiagram();
    }
  }

  function resetDefaultInputs() {
    const midX = currentDiag.xLog
      ? Math.round(Math.sqrt(currentDiag.xMin * currentDiag.xMax))
      : Math.round(((currentDiag.xMin + currentDiag.xMax) / 2) * 10) / 10;
    const midY = currentDiag.yLog
      ? 0.05
      : Math.round(((currentDiag.yMin + currentDiag.yMax) / 2) * 10) / 10;
    xInput.value = midX;
    yInput.value = midY;
  }
  function drawDiagram() {
    const d = currentDiag;
    titleEl.textContent = d.titleRu || d.title;
    subEl.textContent = d.title + ' • Источник: ' + d.source;
    noteEl.textContent = d.note || '';
    xLbl.textContent = d.xLabel;
    yLbl.textContent = d.yLabel;

    const W = 680, H = 440;
    const padL = 62, padR = 24, padT = 24, padB = 52;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    function toSvgX(val) {
      if (d.xLog) {
        const minL = Math.log10(Math.max(0.1, d.xMin));
        const maxL = Math.log10(d.xMax);
        const vL = Math.log10(Math.max(0.1, val));
        return padL + ((vL - minL) / (maxL - minL)) * plotW;
      }
      return padL + ((val - d.xMin) / (d.xMax - d.xMin)) * plotW;
    }

    function toSvgY(val) {
      if (d.yLog) {
        const minL = Math.log10(Math.max(0.0001, d.yMin));
        const maxL = Math.log10(d.yMax);
        const vL = Math.log10(Math.max(0.0001, val));
        return padT + plotH - ((vL - minL) / (maxL - minL)) * plotH;
      }
      return padT + plotH - ((val - d.yMin) / (d.yMax - d.yMin)) * plotH;
    }

    let svg = [];
    svg.push('<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');

    // X Grid & Ticks
    if (d.xLog) {
      const startPow = Math.round(Math.log10(d.xMin));
      const endPow = Math.round(Math.log10(d.xMax));
      for (let p = startPow; p <= endPow; p++) {
        const val = Math.pow(10, p);
        const x = toSvgX(val);
        svg.push('<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (padT + plotH) + '" stroke="#e2e8f0" stroke-width="1"/>');
        const lbl = val >= 1000 ? (val / 1000) + 'k' : String(val);
        svg.push('<text x="' + x + '" y="' + (padT + plotH + 18) + '" text-anchor="middle" font-size="11" fill="#475569">' + lbl + '</text>');
      }
    } else {
      const stepX = d.xStep || 10;
      for (let v = d.xMin; v <= d.xMax + 0.0001; v += stepX) {
        const x = toSvgX(v);
        svg.push('<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (padT + plotH) + '" stroke="#e2e8f0" stroke-width="1"/>');
        const lbl = Math.round(v * 100) / 100;
        svg.push('<text x="' + x + '" y="' + (padT + plotH + 18) + '" text-anchor="middle" font-size="11" fill="#475569">' + lbl + '</text>');
      }
    }

    // Y Grid & Ticks
    if (d.yLog) {
      const startPow = Math.round(Math.log10(d.yMin));
      const endPow = Math.round(Math.log10(d.yMax));
      for (let p = startPow; p <= endPow; p++) {
        const val = Math.pow(10, p);
        const y = toSvgY(val);
        svg.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (padL + plotW) + '" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>');
        svg.push('<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#475569">' + val + '</text>');
      }
    } else {
      const stepY = d.yStep || 20;
      for (let v = d.yMin; v <= d.yMax + 0.0001; v += stepY) {
        const y = toSvgY(v);
        svg.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (padL + plotW) + '" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>');
        const lbl = Math.round(v * 100) / 100;
        svg.push('<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#475569">' + lbl + '</text>');
      }
    }

    // Axis Titles
    svg.push('<text x="' + (padL + plotW / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + escapeHtml(d.xLabel) + '</text>');
    svg.push('<text x="16" y="' + (padT + plotH / 2) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" transform="rotate(-90 16 ' + (padT + plotH / 2) + ')">' + escapeHtml(d.yLabel) + '</text>');

    // SCC Shaded Zone
    if (d.sccZone && d.sccZone.length > 2) {
      const polyPts = d.sccZone.map(function(pt) {
        return toSvgX(pt.c) + ',' + toSvgY(pt.t);
      }).join(' ');
      svg.push('<polygon points="' + polyPts + '" fill="rgba(239, 68, 68, 0.16)" stroke="#ef4444" stroke-width="1" stroke-dasharray="3,3"/>');
    }

    // Boiling Point Curve
    if (d.boilingPoint && d.boilingPoint.length > 1) {
      const bpPath = d.boilingPoint.map(function(pt, idx) {
        return (idx === 0 ? 'M' : 'L') + toSvgX(pt.c).toFixed(1) + ',' + toSvgY(pt.t).toFixed(1);
      }).join(' ');
      svg.push('<path d="' + bpPath + '" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="6,4"/>');
      const lastBp = d.boilingPoint[d.boilingPoint.length - 1];
      svg.push('<text x="' + Math.min(padL + plotW - 18, toSvgX(lastBp.c) + 4) + '" y="' + Math.max(padT + 14, toSvgY(lastBp.t) - 5) + '" font-size="10.5" font-weight="700" fill="#0f172a">BP</text>');
    }

    // Solubility Limit Curve
    if (d.solubilityLimit && d.solubilityLimit.length > 1) {
      const spPath = d.solubilityLimit.map(function(pt, idx) {
        return (idx === 0 ? 'M' : 'L') + toSvgX(pt.c).toFixed(1) + ',' + toSvgY(pt.t).toFixed(1);
      }).join(' ');
      svg.push('<path d="' + spPath + '" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="8,3,2,3"/>');
      const lastSp = d.solubilityLimit[d.solubilityLimit.length - 1];
      svg.push('<text x="' + Math.min(padL + plotW - 18, toSvgX(lastSp.c) + 4) + '" y="' + Math.max(padT + 14, toSvgY(lastSp.t) - 5) + '" font-size="10.5" font-weight="700" fill="#64748b">SP</text>');
    }

    // Alloy Curves
    d.curves.forEach(function(curve, idx) {
      if (hiddenCurves[idx]) return;
      let pathParts = [];
      for (let i = 0; i < curve.points.length; i++) {
        const pt = curve.points[i];
        const prev = i > 0 ? curve.points[i - 1] : null;
        const isBreak = prev && Math.abs(pt.c - prev.c) > 25 && prev.t <= 22 && pt.t <= 22;
        pathParts.push((i === 0 || isBreak ? 'M' : 'L') + toSvgX(pt.c).toFixed(1) + ',' + toSvgY(pt.t).toFixed(1));
      }
      const dashAttr = curve.dashed ? ' stroke-dasharray="5,4"' : '';
      svg.push('<path d="' + pathParts.join(' ') + '" fill="none" stroke="' + curve.color + '" stroke-width="2.5"' + dashAttr + '/>');

      curve.points.forEach(function(pt) {
        svg.push('<circle cx="' + toSvgX(pt.c).toFixed(1) + '" cy="' + toSvgY(pt.t).toFixed(1) + '" r="3" fill="' + curve.color + '"/>');
      });
    });

    // Operating Point Crosshair
    const userX = parseFloat(xInput.value);
    const userY = parseFloat(yInput.value);
    if (!isNaN(userX) && !isNaN(userY) && userX >= d.xMin && userX <= d.xMax && userY >= d.yMin && userY <= d.yMax) {
      const cx = toSvgX(userX);
      const cy = toSvgY(userY);
      svg.push('<line x1="' + cx + '" y1="' + padT + '" x2="' + cx + '" y2="' + (padT + plotH) + '" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>');
      svg.push('<line x1="' + padL + '" y1="' + cy + '" x2="' + (padL + plotW) + '" y2="' + cy + '" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>');
      svg.push('<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>');
    }

    svgEl.innerHTML = svg.join('\n');
    renderLegendAndEval();
  }

  function renderLegendAndEval() {
    const d = currentDiag;
    legendEl.innerHTML = d.curves.map(function(c, idx) {
      const muted = hiddenCurves[idx] ? ' muted' : '';
      const borderStyle = c.dashed ? 'border-bottom: 3px dashed ' + c.color + '; background:transparent;' : 'background:' + c.color + ';';
      return '<div class="iso-leg-item' + muted + '" data-idx="' + idx + '">' +
        '<span class="iso-swatch" style="' + borderStyle + '"></span>' +
        '<span>' + escapeHtml(c.name) + '</span>' +
      '</div>';
    }).join('');

    legendEl.querySelectorAll('.iso-leg-item').forEach(function(el) {
      el.addEventListener('click', function() {
        const i = el.dataset.idx;
        hiddenCurves[i] = !hiddenCurves[i];
        drawDiagram();
      });
    });

    const userX = parseFloat(xInput.value);
    const userY = parseFloat(yInput.value);
    if (isNaN(userX) || isNaN(userY)) {
      evalList.innerHTML = '';
      return;
    }

    if (d.chartType === 'corrosion_rate') {
      evalList.innerHTML = d.curves.map(function(c) {
        const estRate = interpolateY(c.points, userX);
        if (estRate === null) {
          return '<div class="iso-eval-row iso-unk"><span>' + escapeHtml(c.name) + '</span><span>вне диапазона</span></div>';
        }
        const ok = estRate <= 0.1;
        return '<div class="iso-eval-row ' + (ok ? 'iso-ok' : 'iso-bad') + '">' +
          '<span>' + escapeHtml(c.name) + '</span>' +
          '<span>~' + (Math.round(estRate * 100) / 100) + ' мм/год</span>' +
        '</div>';
      }).join('');
      return;
    }

    evalList.innerHTML = d.curves.map(function(c) {
      const limitT = interpolateY(c.points, userX);
      if (limitT === null) {
        return '<div class="iso-eval-row iso-unk"><span>' + escapeHtml(c.name) + '</span><span>вне кривой</span></div>';
      }
      const isSafe = userY <= limitT;
      return '<div class="iso-eval-row ' + (isSafe ? 'iso-ok' : 'iso-bad') + '">' +
        '<span>' + escapeHtml(c.name) + '</span>' +
        '<span>' + (isSafe ? '✅ Стойкий (до ' + Math.round(limitT) + '°C)' : '❌ Превышение (>' + Math.round(limitT) + '°C)') + '</span>' +
      '</div>';
    }).join('');
  }

  sourceSel.addEventListener('change', populateDiagramSelect);
  mediumSel.addEventListener('change', populateDiagramSelect);
  diagSel.addEventListener('change', function() {
    const found = ALL_DIAGRAMS.find(function(item) { return item.id === diagSel.value; });
    if (found) {
      currentDiag = found;
      hiddenCurves = {};
      resetDefaultInputs();
      drawDiagram();
    }
  });
  xInput.addEventListener('input', drawDiagram);
  yInput.addEventListener('input', drawDiagram);

  populateDiagramSelect();
}
