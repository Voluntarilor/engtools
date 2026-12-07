import { fmt, parseNum } from '../../utils.js';

// Модели теплообменников и режимов течения (угол шеврона β от оси потока по HTRI: 30° = soft, 60° = hard)
const PRESETS = {
  gphe_turb: {
    name: 'Пластинчатый ТО (GPHE) — Турбулентный (Re > 400)',
    hasBeta: true,
    n: 0.35,
    note: 'Турбулентный режим в каналах GPHE (Re > 400–1000). Показатели m и p автоматически корректируются по углу шеврона β (от оси потока, как в HTRI).',
  },
  gphe_trans: {
    name: 'Пластинчатый ТО (GPHE) — Переходный (Re ≈ 100–400)',
    hasBeta: true,
    n: 0.33,
    note: 'Переходный режим в GPHE (вязкие среды или низкие скорости). Повышенная чувствительность ΔP к вязкости (p ≈ 0.43–0.55).',
  },
  gphe_lam: {
    name: 'Пластинчатый ТО (GPHE) — Ламинарный (Re < 100)',
    hasBeta: true,
    n: 0.33,
    note: 'Ламинарный режим в GPHE (высоковязкие масла). ΔP линейно зависит от вязкости и скорости (p = 1.00).',
  },
  st_tube_turb: {
    name: 'Кожухотрубный — Трубы: Турбулентный (Re > 10 000)',
    hasBeta: false,
    m: 0.80,
    n: 0.35,
    p: 0.25,
    note: 'Турбулентное течение в гладких трубах (Диттус–Болтер Nu ~ Re^0.80, Блазиус f ~ Re^-0.25).',
  },
  st_tube_trans: {
    name: 'Кожухотрубный — Трубы: Переходный (Re ≈ 2300–10 000)',
    hasBeta: false,
    m: 0.88,
    n: 0.35,
    p: 0.40,
    note: 'Переходный режим в трубах (область Гнилинского). Очень высокая чувствительность α к скорости и числу Re.',
  },
  st_tube_lam: {
    name: 'Кожухотрубный — Трубы: Ламинарный (Re < 2300)',
    hasBeta: false,
    m: 0.33,
    n: 0.33,
    p: 1.00,
    note: 'Ламинарный режим в трубах (закон Гагена–Пуазейля ΔP ~ μ·v, p = 1.0; Зидер–Тейт m ≈ n ≈ 0.33 — рост вязкости удваивает ΔP без влияния на α).',
  },
  st_shell_turb: {
    name: 'Кожухотрубный — Межтрубное: Турбулентный (Re > 1000)',
    hasBeta: false,
    m: 0.63,
    n: 0.36,
    p: 0.22,
    note: 'Турбулентное поперечное обтекание пучка труб (метод Белла–Делавэра, m ≈ 0.63, ΔP ~ v^1.78). Высокий штраф по ΔP при росте скорости.',
  },
  st_shell_trans: {
    name: 'Кожухотрубный — Межтрубное: Переходный (Re ≈ 100–1000)',
    hasBeta: false,
    m: 0.52,
    n: 0.34,
    p: 0.45,
    note: 'Переходный режим в межтрубном пространстве (вязкие нефтепродукты/гликоли). Усиленный рост ΔP с вязкостью (p ≈ 0.45).',
  },
  st_shell_lam: {
    name: 'Кожухотрубный — Межтрубное: Ламинарный (Re < 100)',
    hasBeta: false,
    m: 0.38,
    n: 0.33,
    p: 0.90,
    note: 'Ламинарное обтекание пучка труб (вязкие масла). ΔP почти пропорционален вязкости (p ≈ 0.90), тогда как α слабо зависит от μ (n - m ≈ -0.05).',
  },
};

function getChevronParams(presetKey, beta1, beta2) {
  const b1 = Math.max(20, Math.min(70, beta1));
  const b2 = Math.max(20, Math.min(70, beta2));
  const f2 = (b2 - 30) / 30;

  if (presetKey === 'gphe_lam') {
    return {
      m: 0.40,
      p: 1.00,
      alphaBetaRatio: Math.pow(b2 / b1, 0.35),
      dpBetaRatio: Math.pow(b2 / b1, 1.15),
    };
  }

  if (presetKey === 'gphe_trans') {
    return {
      m: 0.52 + 0.08 * f2,
      p: 0.55 - 0.12 * f2,
      alphaBetaRatio: Math.pow(b2 / b1, 0.55),
      dpBetaRatio: Math.pow(b2 / b1, 1.65),
    };
  }

  // gphe_turb (HTRI / Martin / Kumar)
  return {
    m: 0.66 + 0.11 * f2,
    p: 0.28 - 0.11 * f2,
    alphaBetaRatio: Math.pow(b2 / b1, 0.88),
    dpBetaRatio: Math.pow(b2 / b1, 2.15),
  };
}
export function renderScaling(container) {
  container.innerHTML = [
    '<style>',
    '.sc-grid { display: grid; grid-template-columns: 350px 1fr; gap: 20px; align-items: start; }',
    '@media (max-width: 960px) { .sc-grid { grid-template-columns: 1fr; } }',
    '.sc-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); }',
    '.sc-sec { font-size: 13px; font-weight: 700; color: var(--primary); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.sc-sec:first-child { margin-top: 0; }',
    '.sc-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.sc-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 12px; margin-bottom: 16px; }',
    '.sc-kpi { background: #0f172a; color: #f8fafc; border-radius: 10px; padding: 14px; border: 1px solid #1e293b; }',
    '.sc-kpi-lbl { font-size: 11.5px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.sc-kpi-pct { font-size: 24px; font-weight: 800; margin: 4px 0 2px; }',
    '.sc-kpi-sub { font-size: 12px; color: #cbd5e1; }',
    '.c-pos { color: #34d399; }',
    '.c-neg { color: #fb7185; }',
    '.c-neu { color: #38bdf8; }',
    '.sc-note { background: #f8fafc; border-left: 4px solid var(--accent); padding: 12px 14px; border-radius: 6px; font-size: 13px; color: #334155; line-height: 1.5; margin-bottom: 16px; }',
    '.sc-tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 8px; }',
    '.sc-tbl th { background: #1e293b; color: #fff; padding: 8px 10px; text-align: left; }',
    '.sc-tbl td { padding: 8px 10px; border: 1px solid #e2e8f0; }',
    '.sc-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.sc-presets { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }',
    '.sc-chip { background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 99px; padding: 4px 10px; font-size: 11.5px; cursor: pointer; font-weight: 600; color: #334155; }',
    '.sc-chip:hover { background: #e2e8f0; border-color: var(--accent); }',
    '</style>',
    '<div class="sc-grid">',
    '<div class="sc-card">',
    '<div class="sc-sec">1. Тип аппарата и режим</div>',
    '<div class="field"><label>Геометрия и режим течения</label>',
    '<select id="sc-preset">',
    '<optgroup label="Пластинчатый ТО (GPHE — HTRI)">',
    '<option value="gphe_turb" selected>GPHE — Турбулентный (Re > 400)</option>',
    '<option value="gphe_trans">GPHE — Переходный (Re ≈ 100–400)</option>',
    '<option value="gphe_lam">GPHE — Ламинарный (Re < 100)</option>',
    '</optgroup>',
    '<optgroup label="Кожухотрубный — Трубное пространство">',
    '<option value="st_tube_turb">Трубы — Турбулентный (Re > 10 000)</option>',
    '<option value="st_tube_trans">Трубы — Переходный (Re 2300–10 000)</option>',
    '<option value="st_tube_lam">Трубы — Ламинарный (Re < 2300)</option>',
    '</optgroup>',
    '<optgroup label="Кожухотрубный — Межтрубное пространство">',
    '<option value="st_shell_turb">Межтрубное — Турбулентный (Re > 1000)</option>',
    '<option value="st_shell_trans">Межтрубное — Переходный (Re 100–1000)</option>',
    '<option value="st_shell_lam">Межтрубное — Ламинарный (Re < 100)</option>',
    '</optgroup>',
    '</select></div>',
    '<div id="sc-beta-box" style="margin-top:10px;background:#f0f7ff;padding:10px;border-radius:8px;border:1px solid #bfdbfe;">',
    '<div style="font-size:12px;font-weight:700;color:#1e40af;margin-bottom:6px;">Угол шеврона β (от оси потока, HTRI)</div>',
    '<div class="sc-row2">',
    '<div class="field"><label>Было β₁ (°)</label><select id="sc-b1"><option value="30">30° (Soft / L)</option><option value="45" selected>45° (Medium / M)</option><option value="60">60° (Hard / H)</option><option value="65">65° (Extra Hard)</option></select></div>',
    '<div class="field"><label>Стало β₂ (°)</label><select id="sc-b2"><option value="30">30° (Soft / L)</option><option value="45" selected>45° (Medium / M)</option><option value="60">60° (Hard / H)</option><option value="65">65° (Extra Hard)</option></select></div>',
    '</div></div>',
    '<div class="sc-sec">2. Отношения параметров (Новое / Базовое)</div>',
    '<div class="sc-row2">',
    '<div class="field"><label>Вязкость μ₂ / μ₁</label><input type="number" id="sc-rmu" step="any" value="2.0"></div>',
    '<div class="field"><label>Скорость v₂ / v₁</label><input type="number" id="sc-rv" step="any" value="1.0"></div>',
    '</div>',
    '<div class="sc-row2" style="margin-top:10px;">',
    '<div class="field"><label>Плотность ρ₂ / ρ₁</label><input type="number" id="sc-rrho" step="any" value="1.0"></div>',
    '<div class="field"><label>Теплопров. λ₂ / λ₁</label><input type="number" id="sc-rlam" step="any" value="1.0"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Теплоёмкость cp₂ / cp₁</label><input type="number" id="sc-rcp" step="any" value="1.0"></div>',
    '<div class="sc-presets">',
    '<span class="sc-chip" data-mu="2" data-v="1" data-b1="45" data-b2="45">μ₂ = 2·μ₁</span>',
    '<span class="sc-chip" data-mu="1" data-v="2" data-b1="45" data-b2="45">v₂ = 2·v₁</span>',
    '<span class="sc-chip" data-mu="1" data-v="1" data-b1="30" data-b2="60">β: 30° → 60°</span>',
    '<span class="sc-chip" data-mu="1" data-v="1" data-b1="60" data-b2="30">β: 60° → 30°</span>',
    '</div>',
    '<button type="button" class="btn btn-primary" id="btn-sc-calc" style="margin-top:16px;width:100%;">Рассчитать изменение (%)</button>',
    '</div>',
    '<div class="sc-card" id="sc-results-area"></div>',
    '</div>',
  ].join('');
  const presetEl = document.getElementById('sc-preset');
  const betaBox = document.getElementById('sc-beta-box');

  presetEl.addEventListener('change', () => {
    betaBox.style.display = PRESETS[presetEl.value].hasBeta ? 'block' : 'none';
    runScalingCalc();
  });

  container.querySelectorAll('.sc-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('sc-rmu').value = chip.dataset.mu;
      document.getElementById('sc-rv').value = chip.dataset.v;
      document.getElementById('sc-rrho').value = '1.0';
      document.getElementById('sc-rlam').value = '1.0';
      document.getElementById('sc-rcp').value = '1.0';
      if (PRESETS[presetEl.value].hasBeta) {
        document.getElementById('sc-b1').value = chip.dataset.b1;
        document.getElementById('sc-b2').value = chip.dataset.b2;
      }
      runScalingCalc();
    });
  });

  document.getElementById('btn-sc-calc').addEventListener('click', runScalingCalc);

  function fmtPct(ratio) {
    const pct = (ratio - 1) * 100;
    const sign = pct > 0.05 ? '+' : '';
    return sign + fmt(pct, 1) + '%';
  }

  function pctClass(ratio, invertGood = false) {
    if (Math.abs(ratio - 1) < 0.001) return 'c-neu';
    const isUp = ratio > 1;
    if (!invertGood) return isUp ? 'c-pos' : 'c-neg';
    return isUp ? 'c-neg' : 'c-pos';
  }

  function runScalingCalc() {
    const key = presetEl.value;
    const preset = PRESETS[key];

    const rMu = parseNum(document.getElementById('sc-rmu').value);
    const rV = parseNum(document.getElementById('sc-rv').value);
    const rRho = parseNum(document.getElementById('sc-rrho').value);
    const rLam = parseNum(document.getElementById('sc-rlam').value);
    const rCp = parseNum(document.getElementById('sc-rcp').value);

    if ([rMu, rV, rRho, rLam, rCp].some(x => !isFinite(x) || x <= 0)) {
      return alert('Все отношения параметров должны быть положительными числами (> 0).');
    }

    let m, n = preset.n, p, alphaBeta = 1, dpBeta = 1, betaText = 'Не применимо';
    if (preset.hasBeta) {
      const b1 = parseNum(document.getElementById('sc-b1').value);
      const b2 = parseNum(document.getElementById('sc-b2').value);
      const chev = getChevronParams(key, b1, b2);
      m = chev.m;
      p = chev.p;
      alphaBeta = chev.alphaBetaRatio;
      dpBeta = chev.dpBetaRatio;
      betaText = b1 + '° → ' + b2 + '°';
    } else {
      m = preset.m;
      p = preset.p;
    }

    const a_v = Math.pow(rV, m);
    const a_mu = Math.pow(rMu, n - m);
    const a_rho = Math.pow(rRho, m);
    const a_cp = Math.pow(rCp, n);
    const a_lam = Math.pow(rLam, 1 - n);
    const alphaRatio = alphaBeta * a_v * a_mu * a_rho * a_cp * a_lam;

    const dp_v = Math.pow(rV, 2 - p);
    const dp_mu = Math.pow(rMu, p);
    const dp_rho = Math.pow(rRho, 1 - p);
    const dpRatio = dpBeta * dp_v * dp_mu * dp_rho;

    const wpRatio = dpRatio * rV;
    const jFactorRatio = alphaRatio / Math.pow(dpRatio, 1 / 3);

    const factors = [
      { label: 'Скорость / расход (v₂/v₁ = ' + fmt(rV, 2) + ')', expA: 'v^' + fmt(m, 2), rA: a_v, expP: 'v^' + fmt(2 - p, 2), rP: dp_v },
      { label: 'Вязкость (μ₂/μ₁ = ' + fmt(rMu, 2) + ')', expA: 'μ^' + fmt(n - m, 2), rA: a_mu, expP: 'μ^' + fmt(p, 2), rP: dp_mu },
      { label: 'Угол шеврона β (' + betaText + ')', expA: 'f(β)', rA: alphaBeta, expP: 'f(β)', rP: dpBeta },
      { label: 'Плотность (ρ₂/ρ₁ = ' + fmt(rRho, 2) + ')', expA: 'ρ^' + fmt(m, 2), rA: a_rho, expP: 'ρ^' + fmt(1 - p, 2), rP: dp_rho },
      { label: 'Теплопроводность (λ₂/λ₁ = ' + fmt(rLam, 2) + ')', expA: 'λ^' + fmt(1 - n, 2), rA: a_lam, expP: '—', rP: 1 },
      { label: 'Теплоёмкость (cp₂/cp₁ = ' + fmt(rCp, 2) + ')', expA: 'cp^' + fmt(n, 2), rA: a_cp, expP: '—', rP: 1 },
    ];

    const bars = [
      { name: 'Теплоотдача α', ratio: alphaRatio, color: '#10b981' },
      { name: 'Потери давления ΔP', ratio: dpRatio, color: '#f43f5e' },
      { name: 'Мощность насоса Wp', ratio: wpRatio, color: '#f59e0b' },
    ];
    const maxRatio = Math.max(2.2, ...bars.map(b => b.ratio));

    const svgBars = bars.map((b, idx) => {
      const y = 18 + idx * 44;
      const baseW = (1 / maxRatio) * 320;
      const newW = Math.min(340, (b.ratio / maxRatio) * 320);
      return (
        '<text x="0" y="' + (y + 12) + '" font-size="12" font-weight="600" fill="#1e293b">' + b.name + '</text>' +
        '<rect x="155" y="' + y + '" width="' + baseW + '" height="10" rx="3" fill="#cbd5e1"/>' +
        '<rect x="155" y="' + (y + 13) + '" width="' + newW + '" height="12" rx="3" fill="' + b.color + '"/>' +
        '<text x="' + (162 + newW) + '" y="' + (y + 23) + '" font-size="12" font-weight="700" fill="#0f172a">' + fmtPct(b.ratio) + ' (' + fmt(b.ratio, 2) + '×)</text>'
      );
    }).join('');

    const rowsHtml = factors.map(f =>
      '<tr>' +
      '<td>' + f.label + '</td>' +
      '<td style="font-family:monospace;font-size:12px;">' + f.expA + '</td>' +
      '<td style="font-weight:700;" class="' + pctClass(f.rA, false) + '">' + fmtPct(f.rA) + ' <span style="color:#64748b;font-weight:400;">(' + fmt(f.rA, 2) + '×)</span></td>' +
      '<td style="font-family:monospace;font-size:12px;">' + f.expP + '</td>' +
      '<td style="font-weight:700;" class="' + pctClass(f.rP, true) + '">' + fmtPct(f.rP) + ' <span style="color:#64748b;font-weight:400;">(' + fmt(f.rP, 2) + '×)</span></td>' +
      '</tr>'
    ).join('');

    document.getElementById('sc-results-area').innerHTML =
      '<div class="sc-kpis">' +
        '<div class="sc-kpi"><div class="sc-kpi-lbl">Коэф. теплоотдачи α</div><div class="sc-kpi-pct ' + pctClass(alphaRatio, false) + '">' + fmtPct(alphaRatio) + '</div><div class="sc-kpi-sub">Множитель α₂/α₁ = ' + fmt(alphaRatio, 3) + '×</div></div>' +
        '<div class="sc-kpi"><div class="sc-kpi-lbl">Перепад давления ΔP</div><div class="sc-kpi-pct ' + pctClass(dpRatio, true) + '">' + fmtPct(dpRatio) + '</div><div class="sc-kpi-sub">Множитель ΔP₂/ΔP₁ = ' + fmt(dpRatio, 3) + '×</div></div>' +
        '<div class="sc-kpi"><div class="sc-kpi-lbl">Мощность прокачки Wp</div><div class="sc-kpi-pct ' + pctClass(wpRatio, true) + '">' + fmtPct(wpRatio) + '</div><div class="sc-kpi-sub">Множитель Wp₂/Wp₁ = ' + fmt(wpRatio, 3) + '×</div></div>' +
        '<div class="sc-kpi"><div class="sc-kpi-lbl">Эффективность (j / f¹/³)</div><div class="sc-kpi-pct ' + pctClass(jFactorRatio, false) + '">' + fmtPct(jFactorRatio) + '</div><div class="sc-kpi-sub">m = ' + fmt(m, 2) + ', n = ' + fmt(n, 2) + ', p = ' + fmt(p, 2) + '</div></div>' +
      '</div>' +
      '<div class="sc-note"><b>Режим расчёта:</b> ' + preset.note + '</div>' +
      '<div class="sc-sec">Визуальное сравнение (Серый = База 100%, Цвет = Новый режим)</div>' +
      '<div style="overflow-x:auto;margin-bottom:16px;"><svg width="580" height="150" viewBox="0 0 580 150" style="max-width:100%;height:auto;">' + svgBars + '</svg></div>' +
      '<div class="sc-sec">Вклад каждого параметра в изменение α и ΔP</div>' +
      '<div style="overflow-x:auto;"><table class="sc-tbl"><thead><tr><th>Фактор</th><th>Закон α</th><th>Влияние на α</th><th>Закон ΔP</th><th>Влияние на ΔP</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>';
  }

  runScalingCalc();
}
