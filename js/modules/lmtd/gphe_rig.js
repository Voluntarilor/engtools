import { fmt, parseNum, bindPersist } from '../../utils.js';

const TEST_PLATES = {
  pr_05e: {
    name: 'Пластина в ёлку «ПР-0,5 Е» (СССР, ур. 120–122)',
    desc: 'Сетчато-поточная пластина с пересекающимися наклонными гофрами треугольного профиля (Sн = 14 мм, h = 4 мм).',
    A: 0.135, n: 0.73, B: 22.4, s: 0.25,
    de_mm: 8.0, f1_cm2: 18.0, F1_m2: 0.50, Lp_m: 1.15,
    delta_mm: 0.8, lam_w: 16.2, d_port_mm: 50,
  },
  pr_05m: {
    name: 'Пластина в ёлку «ПР-0,5 М» (модерн., ур. 120, 127)',
    desc: 'Модернизированный вход/выход и шаг гофр Sн = 18 мм, h = 5 мм: при той же теплоотдаче (A=0.135) сопротивление снижено на 33%.',
    A: 0.135, n: 0.73, B: 15.0, s: 0.25,
    de_mm: 9.6, f1_cm2: 24.0, F1_m2: 0.50, Lp_m: 1.00,
    delta_mm: 0.8, lam_w: 16.2, d_port_mm: 55,
  },
  p2_al: {
    name: 'Пластина «П-2» / Alfa Laval P-11 (ур. 83–85)',
    desc: 'Ленточно-поточная пластина с горизонтальными рифлями треугольной формы (S = 22.5 мм, h = 7 мм).',
    A: 0.100, n: 0.70, B: 11.2, s: 0.25,
    de_mm: 5.9, f1_cm2: 8.0, F1_m2: 0.20, Lp_m: 0.80,
    delta_mm: 0.7, lam_w: 16.2, d_port_mm: 36,
  },
  rosenblad_3s: {
    name: 'Пластина «Розенблад-3S» (синус. ёлка, ур. 135–137)',
    desc: 'Сетчато-поточная пластина с синусоидальными наклонными гофрами (2300 точек контакта, Sн = 10 мм, h = 3.2 мм).',
    A: 0.135, n: 0.73, B: 22.4, s: 0.25,
    de_mm: 5.4, f1_cm2: 10.0, F1_m2: 0.33, Lp_m: 0.89,
    delta_mm: 0.7, lam_w: 16.2, d_port_mm: 40,
  },
  k_02: {
    name: 'Квадратная пластина в ёлку «0,2-К» (ур. 132–134)',
    desc: 'Квадратная пластина (поворот соседних пластин на 90° при сборке, Sн = 18 мм, h = 4 мм).',
    A: 0.090, n: 0.73, B: 17.0, s: 0.25,
    de_mm: 7.5, f1_cm2: 16.0, F1_m2: 0.20, Lp_m: 0.442,
    delta_mm: 0.7, lam_w: 16.2, d_port_mm: 36,
  },
  smooth_slot: {
    name: 'Эталон: Гладкий плоский щелевой канал (ур. 73–74)',
    desc: 'Базовый гладкий канал без турбулизаторов (Nu = 0.021·Re^0.8·Pr^0.43, ξ = 0.3164·Re^-0.25) для оценки выигрыша гофр.',
    A: 0.021, n: 0.80, B: 0.3164, s: 0.25,
    de_mm: 8.0, f1_cm2: 18.0, F1_m2: 0.50, Lp_m: 1.15,
    delta_mm: 0.8, lam_w: 16.2, d_port_mm: 50,
  },
};

function waterProps(tC) {
  const t = Math.max(2, Math.min(98, tC));
  const rho = 1000.3 - 0.055 * t - 0.0038 * t * t;
  const cp = 4217 - 3.3 * t + 0.095 * t * t - 0.00095 * t * t * t + 0.0000038 * Math.pow(t, 4);
  const mu = 2.414e-5 * Math.pow(10, 247.8 / (t + 133.15));
  const nu = mu / rho;
  const lam = 0.561 + 0.00193 * t - 0.0000078 * t * t;
  const Pr = (mu * cp) / lam;
  return { rho, cp, mu, nu, lam, Pr };
}

function lmtdCounter(t1_in, t1_out, t2_in, t2_out) {
  const dtA = t1_in - t2_out;
  const dtB = t1_out - t2_in;
  if (dtA <= 0.01 || dtB <= 0.01) return Math.max(0.1, (dtA + dtB) / 2);
  if (Math.abs(dtA - dtB) < 0.05) return (dtA + dtB) / 2;
  return (dtA - dtB) / Math.log(dtA / dtB);
}

function linReg(pts) {
  const n = pts.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    sx += p.x; sy += p.y;
    sxx += p.x * p.x; sxy += p.x * p.y; syy += p.y * p.y;
  }
  const denom = n * sxx - sx * sx;
  if (Math.abs(denom) < 1e-12) return null;
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  const rNum = n * sxy - sx * sy;
  const rDen = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  const r2 = rDen > 1e-12 ? Math.pow(rNum / rDen, 2) : 1;
  return { slope, intercept, r2 };
}
export function renderGpheRig(container) {
  let loggedRuns = [];
  let lastSim = null;
  let currentMode = 'thermocouple';

  container.innerHTML = [
    '<style>',
    '.gr-wrap { display: flex; flex-direction: column; gap: 18px; }',
    '.gr-top { display: grid; grid-template-columns: 355px 1fr; gap: 18px; align-items: start; }',
    '@media (max-width: 1020px) { .gr-top { grid-template-columns: 1fr; } }',
    '.gr-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 18px; box-shadow: var(--shadow); }',
    '.gr-sec { font-size: 12.5px; font-weight: 700; color: var(--primary); margin: 14px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.gr-sec:first-child { margin-top: 0; }',
    '.gr-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.gr-rig-box { background: #0f172a; border-radius: 12px; padding: 14px; color: #f8fafc; border: 1px solid #1e293b; }',
    '.gr-rig-hdr { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }',
    '.gr-badge { background: #1e293b; border: 1px solid #334155; padding: 4px 10px; border-radius: 99px; font-size: 12px; color: #38bdf8; font-weight: 600; }',
    '.gr-gauges { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-top: 12px; }',
    '.gr-g { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 10px 12px; }',
    '.gr-g-lbl { font-size: 11px; color: #94a3b8; }',
    '.gr-g-val { font-size: 17px; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }',
    '.gr-g-sub { font-size: 11px; color: #cbd5e1; margin-top: 2px; }',
    '.g-hot { color: #fb7185; } .g-cold { color: #38bdf8; } .g-wall { color: #fbbf24; } .g-ok { color: #34d399; }',
    '.gr-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }',
    '.gr-tbl { width: 100%; border-collapse: collapse; font-size: 12px; }',
    '.gr-tbl th { background: #1e293b; color: #fff; padding: 7px 6px; text-align: center; white-space: nowrap; }',
    '.gr-tbl td { padding: 6px 6px; border: 1px solid #e2e8f0; text-align: center; font-variant-numeric: tabular-nums; }',
    '.gr-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.gr-plots { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 14px; }',
    '.gr-step { background: #f8fafc; border-left: 4px solid var(--accent); border-radius: 6px; padding: 12px 14px; margin-bottom: 12px; font-size: 13.5px; line-height: 1.55; color: #1e293b; }',
    '.gr-formula { background: #fff; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 12px; margin: 6px 0; font-family: "Cambria Math", "Times New Roman", serif; font-size: 14.5px; color: #0f172a; overflow-x: auto; }',
    '.gr-live-num { font-family: monospace; font-size: 12.5px; color: #0369a1; background: #e0f2fe; padding: 2px 6px; border-radius: 4px; font-weight: 700; }',
    '.gr-tabs { display: flex; gap: 6px; margin-bottom: 10px; }',
    '.gr-tab { flex: 1; padding: 7px 10px; border: 1px solid #cbd5e1; background: #f1f5f9; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; text-align: center; color: #334155; }',
    '.gr-tab.active { background: var(--primary); color: #fff; border-color: var(--primary); }',
    '</style>',
    '<div class="gr-wrap">',
    '<div class="gr-top">',
    '<div class="gr-card">',
    '<div class="gr-sec">1. Методика испытаний (Барановский, гл. IV)</div>',
    '<div class="gr-tabs">',
    '<div class="gr-tab active" data-mode="thermocouple" role="button" tabindex="0">Термопары tст (Рис. 95)</div>',
    '<div class="gr-tab" data-mode="equal_w" role="button" tabindex="0">Метод W₁=W₂ (Рис. 96)</div>',
    '</div>',
    '<div id="gr-mode-hint" style="font-size:12px;color:#475569;background:#f8fafc;padding:8px;border-radius:6px;margin-bottom:10px;line-height:1.4;">',
    'В стенку центральной пластины зачеканены 4 медь-константановые термопары (tст1…tст4). Позволяет задавать разные расходы G₁ ≠ G₂ и напрямую измерять (Pr_ж / Pr_ст)^0.25.',
    '</div>',
    '<div class="gr-sec">2. Исследуемая пластина (табл. Барановского)</div>',
    '<div class="field"><label>Образец пластины (пакет 3 пластины / 2 канала)</label>',
    '<select id="gr-plate">',
    '<option value="pr_05e" selected>Пластина в ёлку «ПР-0,5 Е» (ур. 120–122)</option>',
    '<option value="pr_05m">Пластина в ёлку «ПР-0,5 М» (ур. 120, 127)</option>',
    '<option value="p2_al">Пластина «П-2» / Alfa Laval P-11 (ур. 83–85)</option>',
    '<option value="rosenblad_3s">Пластина «Розенблад-3S» (ур. 135–137)</option>',
    '<option value="k_02">Квадратная пластина «0,2-К» (ур. 132–134)</option>',
    '<option value="smooth_slot">Эталон: Гладкий щелевой канал (ур. 73–74)</option>',
    '</select></div>',
    '<div id="gr-plate-geom" style="font-size:12px;color:#334155;background:#f0f9ff;padding:8px;border-radius:6px;margin-top:6px;border:1px solid #bae6fd;line-height:1.45;"></div>',
    '<div class="gr-sec">3. Режимные параметры (Вход в стенд)</div>',
    '<div class="gr-row2">',
    '<div class="field"><label>Расход горячей G₁ (кг/ч)</label><input type="number" id="gr-g1" min="80" max="4500" step="25" value="800"></div>',
    '<div class="field"><label>Расход холодной G₂ (кг/ч)</label><input type="number" id="gr-g2" min="80" max="4500" step="25" value="1100"></div>',
    '</div>',
    '<div class="gr-row2" style="margin-top:8px;">',
    '<div class="field"><label>Вход гор. t\'₁ (°C)</label><input type="number" id="gr-t1in" min="25" max="95" step="1" value="70"></div>',
    '<div class="field"><label>Вход хол. t\'₂ (°C)</label><input type="number" id="gr-t2in" min="2" max="55" step="1" value="15"></div>',
    '</div>',
    '<div style="margin-top:10px;display:flex;align-items:center;gap:8px;font-size:12.5px;color:#334155;">',
    '<input type="checkbox" id="gr-noise" checked style="width:auto;">',
    '<label for="gr-noise" style="margin:0;cursor:pointer;">Реалистичная погрешность приборов (±1.2%)</label>',
    '</div>',
    '<div class="gr-btns">',
    '<span class="btn btn-primary" id="btn-gr-log" role="button" tabindex="0" style="flex:1;text-align:center;cursor:pointer;">📸 Записать точку</span>',
    '<span class="btn btn-secondary" id="btn-gr-sweep" role="button" tabindex="0" style="cursor:pointer;">⚡ Серия 5 точек</span>',
    '</div>',
    '</div>',
    '<div class="gr-rig-box">',
    '<div class="gr-rig-hdr">',
    '<div style="font-weight:700;font-size:15px;">🔬 Экспериментальный стенд ПТО (противоток, дистиллированная вода)</div>',
    '<div class="gr-badge" id="gr-regime-badge">Re₁ = — | Турбулентный</div>',
    '</div>',
    '<div id="gr-svg-rig" style="width:100%;overflow-x:auto;"></div>',
    '<div class="gr-gauges" id="gr-gauges-panel"></div>',
    '</div>',
    '</div>',
    '<div class="gr-card">',
    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">',
    '<div class="gr-sec" style="margin:0;border:none;">4. Журнал опытов, вывод Nu, ξ и энергоэффективность α = f(N₀) (Рис. 104)</div>',
    '<div style="display:flex;gap:8px;">',
    '<span class="btn btn-secondary" id="btn-gr-reveal" role="button" tabindex="0" style="font-size:12px;padding:6px 10px;cursor:pointer;">👁 Паспортные A, n, B, s</span>',
    '<span class="btn btn-secondary" id="btn-gr-clear" role="button" tabindex="0" style="font-size:12px;padding:6px 10px;cursor:pointer;">🗑 Очистить</span>',
    '</div>',
    '</div>',
    '<div id="gr-reveal-box" hidden style="background:#fefce8;border:1px solid #fde047;padding:10px 12px;border-radius:8px;margin-bottom:12px;font-size:13px;color:#713f12;"></div>',
    '<div class="gr-plots" id="gr-plots-area"></div>',
    '<div style="overflow-x:auto;margin-top:14px;">',
    '<table class="gr-tbl" id="gr-log-table">',
    '<thead><tr>',
    '<th>№</th><th>G₁ (кг/ч)</th><th>t\'₁ / t"₁ (°C)</th><th>t\'₂ / t"₂ (°C)</th><th>t̄_ст (°C)</th>',
    '<th>ΔP_кан (кПа)</th><th>Re₁</th><th>(Pr_ж/Pr_ст)^0.25</th>',
    '<th>α₁ (Вт/м²К)</th><th>Nu₁</th><th>K₀</th><th>ξ₁</th><th>N₀ (Вт/м²)</th>',
    '</tr></thead>',
    '<tbody id="gr-log-tbody"><tr><td colspan="13" style="color:#64748b;padding:14px;">Измените расход G₁ (например, от 250 до 3000 кг/ч) и нажмите <b>«📸 Записать точку»</b> или <b>«⚡ Серия 5 точек»</b>.</td></tr></tbody>',
    '</table>',
    '</div>',
    '</div>',
    '<div class="gr-card" id="gr-manual-card"></div>',
    '</div>',
  ].join('');
  bindPersist(container, 'gphe_rig');

  const plateEl = container.querySelector('#gr-plate');
  const g1El = container.querySelector('#gr-g1');
  const g2El = container.querySelector('#gr-g2');
  const t1inEl = container.querySelector('#gr-t1in');
  const t2inEl = container.querySelector('#gr-t2in');
  const noiseEl = container.querySelector('#gr-noise');

  container.querySelectorAll('.gr-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      container.querySelectorAll('.gr-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.dataset.mode;
      const hint = container.querySelector('#gr-mode-hint');
      if (currentMode === 'equal_w') {
        g2El.value = g1El.value;
        g2El.disabled = true;
        hint.textContent = 'Метод равных водяных эквивалентов W₁ = W₂ (Рис. 96–97). Термопары в стенку не заделываются: t̄_ст1 и t̄_ст2 вычисляются по отношению φ = α₁/α₂ (ур. 54, 64–65).';
      } else {
        g2El.disabled = false;
        hint.textContent = 'В стенку центральной пластины зачеканены 4 медь-константановые термопары (tст1…tст4). Позволяет задавать разные расходы G₁ ≠ G₂ и напрямую измерять (Pr_ж / Pr_ст)^0.25.';
      }
      loggedRuns = [];
      renderLogTable();
      simulateAndRender();
    });
  });

  plateEl.addEventListener('change', () => {
    loggedRuns = [];
    container.querySelector('#gr-reveal-box').hidden = true;
    renderLogTable();
    simulateAndRender();
  });

  [g1El, g2El, t1inEl, t2inEl, noiseEl].forEach(el => {
    let _tmr; el.addEventListener('input', () => { clearTimeout(_tmr); _tmr = setTimeout(() => {
      if (currentMode === 'equal_w') g2El.value = g1El.value;
      simulateAndRender();
    }, 120); });
  });

  function runRigPhysics(plate, g1_kgh, g2_kgh, t1_in, t2_in, withNoise) {
    const de = plate.de_mm / 1000;
    const f_ch = plate.f1_cm2 * 1e-4;
    const F_ht = plate.F1_m2;
    const A_port = Math.PI * Math.pow(plate.d_port_mm / 2000, 2);

    const m1 = g1_kgh / 3600;
    const m2 = g2_kgh / 3600;

    let t1_out = t1_in - 12;
    let t2_out = t2_in + 10;
    let tw1 = (t1_in + t2_in) / 2 + 1;
    let tw2 = (t1_in + t2_in) / 2 - 1;

    let p1, p2, pw1, pw2, w1, w2, Re1, Re2, alpha1, alpha2, U, Q, dTlm;

    for (let iter = 0; iter < 18; iter++) {
      const t1_avg = 0.5 * (t1_in + t1_out);
      const t2_avg = 0.5 * (t2_in + t2_out);
      p1 = waterProps(t1_avg);
      p2 = waterProps(t2_avg);
      pw1 = waterProps(tw1);
      pw2 = waterProps(tw2);

      w1 = m1 / (p1.rho * f_ch);
      w2 = m2 / (p2.rho * f_ch);
      Re1 = (w1 * de) / p1.nu;
      Re2 = (w2 * de) / p2.nu;

      const mikh1 = Math.pow(p1.Pr / pw1.Pr, 0.25);
      const mikh2 = Math.pow(p2.Pr / pw2.Pr, 0.25);

      const Nu1 = plate.A * Math.pow(Re1, plate.n) * Math.pow(p1.Pr, 0.43) * mikh1;
      const Nu2 = plate.A * Math.pow(Re2, plate.n) * Math.pow(p2.Pr, 0.43) * mikh2;

      alpha1 = (Nu1 * p1.lam) / de;
      alpha2 = (Nu2 * p2.lam) / de;

      const R_wall = (plate.delta_mm / 1000) / plate.lam_w;
      U = 1 / (1 / alpha1 + R_wall + 1 / alpha2);

      const W1 = m1 * p1.cp;
      const W2 = m2 * p2.cp;
      const Wmin = Math.min(W1, W2);
      const Wmax = Math.max(W1, W2);
      const Cr = Wmin / Wmax;
      const NTU = (U * F_ht) / Wmin;

      let eps;
      if (Math.abs(1 - Cr) < 1e-4) {
        eps = NTU / (1 + NTU);
      } else {
        const expTerm = Math.exp(-NTU * (1 - Cr));
        eps = (1 - expTerm) / (1 - Cr * expTerm);
      }

      Q = eps * Wmin * (t1_in - t2_in);
      t1_out = t1_in - Q / W1;
      t2_out = t2_in + Q / W2;

      dTlm = lmtdCounter(t1_in, t1_out, t2_in, t2_out);
      const q = Q / F_ht;

      tw1 = 0.5 * (t1_in + t1_out) - q / alpha1;
      tw2 = 0.5 * (t2_in + t2_out) + q / alpha2;
    }

    const xi1_iso = plate.B * Math.pow(Re1, -plate.s);
    const xi1_noniso = xi1_iso * Math.pow(pw1.Pr / p1.Pr, 1 / 3);
    const dP1_ch = xi1_noniso * (plate.Lp_m / de) * (p1.rho * w1 * w1) / 2;
    const w1_port = m1 / (p1.rho * A_port);
    const dP1_port = 1.4 * (p1.rho * w1_port * w1_port) / 2;
    const dP1_tot = dP1_ch + dP1_port;

    const jitter = (amp) => (withNoise ? 1 + (Math.random() * 2 - 1) * amp : 1);
    const tcPositions = new Array(0.15, 0.40, 0.65, 0.88);

    const meas = {
      g1: g1_kgh * jitter(0.008),
      g2: g2_kgh * jitter(0.008),
      t1_in: t1_in + (withNoise ? (Math.random() - 0.5) * 0.16 : 0),
      t1_out: t1_out + (withNoise ? (Math.random() - 0.5) * 0.16 : 0),
      t2_in: t2_in + (withNoise ? (Math.random() - 0.5) * 0.16 : 0),
      t2_out: t2_out + (withNoise ? (Math.random() - 0.5) * 0.16 : 0),
      dP1_tot: dP1_tot * jitter(0.012),
      tc: tcPositions.map(pos => {
        const t_loc = (tw1 + tw2) / 2 + (0.5 - pos) * (t1_in - t1_out) * 0.72;
        return t_loc + (withNoise ? (Math.random() - 0.5) * 0.25 : 0);
      }),
    };

    const t1_m = 0.5 * (meas.t1_in + meas.t1_out);
    const t2_m = 0.5 * (meas.t2_in + meas.t2_out);
    const pm1 = waterProps(t1_m);
    const pm2 = waterProps(t2_m);

    const Q1_meas = (meas.g1 / 3600) * pm1.cp * (meas.t1_in - meas.t1_out);
    const Q2_meas = (meas.g2 / 3600) * pm2.cp * (meas.t2_out - meas.t2_in);
    const Q_avg = 0.5 * (Q1_meas + Q2_meas);
    const q_meas = Q_avg / F_ht;
    const dTlm_meas = lmtdCounter(meas.t1_in, meas.t1_out, meas.t2_in, meas.t2_out);
    const U_meas = Q_avg / (F_ht * dTlm_meas);

    let tw1_exp, tw2_exp, alpha1_exp, alpha2_exp, phi_exp = null;
    const R_wall = (plate.delta_mm / 1000) / plate.lam_w;
    const dT_wall = q_meas * R_wall;

    if (currentMode === 'thermocouple') {
      const tc_avg = meas.tc.reduce((a, b) => a + b, 0) / meas.tc.length;
      tw1_exp = tc_avg + 0.5 * dT_wall;
      tw2_exp = tc_avg - 0.5 * dT_wall;
      alpha1_exp = Q_avg / (F_ht * Math.max(0.2, t1_m - tw1_exp));
      alpha2_exp = Q_avg / (F_ht * Math.max(0.2, tw2_exp - t2_m));
    } else {
      const n0 = 0.72;
      phi_exp = (pm1.lam / pm2.lam) * Math.pow(pm2.nu / pm1.nu, n0) * Math.pow(pm1.Pr / pm2.Pr, 0.68);
      const dt_mean = 0.5 * ((meas.t1_in - meas.t2_out) + (meas.t1_out - meas.t2_in));
      const dt1 = (dt_mean - dT_wall) / (1 + phi_exp);
      const dt2 = (phi_exp * (dt_mean - dT_wall)) / (1 + phi_exp);
      tw1_exp = t1_m - dt1;
      tw2_exp = t2_m + dt2;
      alpha1_exp = q_meas / Math.max(0.2, dt1);
      alpha2_exp = q_meas / Math.max(0.2, dt2);
    }

    const pwm1 = waterProps(tw1_exp);
    const w1_exp = (meas.g1 / 3600) / (pm1.rho * f_ch);
    const Re1_exp = (w1_exp * de) / pm1.nu;
    const Nu1_exp = (alpha1_exp * de) / pm1.lam;
    const mikh_exp = Math.pow(pm1.Pr / pwm1.Pr, 0.25);
    const K0_exp = Nu1_exp / (Math.pow(pm1.Pr, 0.43) * mikh_exp);

    const w1_port_exp = (meas.g1 / 3600) / (pm1.rho * A_port);
    const dP1_ch_exp = Math.max(10, meas.dP1_tot - 1.4 * 0.5 * pm1.rho * w1_port_exp * w1_port_exp);
    const Eu1_exp = dP1_ch_exp / (pm1.rho * w1_exp * w1_exp);
    const xi1_noniso_exp = 2 * Eu1_exp * (de / plate.Lp_m);
    const xi1_iso_exp = xi1_noniso_exp / Math.pow(pwm1.Pr / pm1.Pr, 1 / 3);

    const V1_m3s = (meas.g1 / 3600) / pm1.rho;
    const N0_exp = (V1_m3s * dP1_ch_exp) / F_ht;

    return {
      plate, de, f_ch, F_ht, meas,
      t1_m, t2_m, pm1, pm2, pwm1,
      Q1_meas, Q2_meas, Q_avg, q_meas, dTlm_meas, U_meas,
      tw1_exp, tw2_exp, alpha1_exp, alpha2_exp, phi_exp,
      w1_exp, Re1_exp, Nu1_exp, mikh_exp, K0_exp,
      dP1_ch_exp, Eu1_exp, xi1_iso_exp, N0_exp,
    };
  }
  function svgEl(tag, attrs, text) {
    const NS = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');
    const el = document.createElementNS(NS, tag);
    if (attrs) { for (const k in attrs) el.setAttribute(k, attrs[k]); }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderRigSvg(sim) {
    const host = container.querySelector('#gr-svg-rig');
    host.innerHTML = '';
    const { meas, tw1_exp, tw2_exp } = sim;
    const isTC = currentMode === 'thermocouple';

    const svg = svgEl('svg', { viewBox: '0 0 760 275', style: 'width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#0b1120;border-radius:8px;border:1px solid #1e293b;' });
    const defs = svgEl('defs');
    const mHot = svgEl('marker', { id: 'arr-hot', viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto' });
    mHot.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#fb7185' }));
    const mCold = svgEl('marker', { id: 'arr-cold', viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto' });
    mCold.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#38bdf8' }));
    defs.appendChild(mHot); defs.appendChild(mCold); svg.appendChild(defs);

    svg.appendChild(svgEl('text', { x: 16, y: 22, 'font-size': 12, fill: '#94a3b8', 'font-weight': 600 }, isTC ? 'Схема с заделкой термопар в стенку (Рис. 95 Барановского)' : 'Схема при равенстве водяных эквивалентов W₁ = W₂ (Рис. 96 Барановского)'));
    svg.appendChild(svgEl('path', { d: 'M 40 65 L 265 65 L 265 95', stroke: '#fb7185', 'stroke-width': 4, fill: 'none', 'marker-end': 'url(#arr-hot)' }));
    svg.appendChild(svgEl('path', { d: 'M 265 210 L 265 242 L 40 242', stroke: '#fda4af', 'stroke-width': 4, fill: 'none', 'marker-end': 'url(#arr-hot)' }));
    svg.appendChild(svgEl('path', { d: 'M 720 242 L 495 242 L 495 210', stroke: '#38bdf8', 'stroke-width': 4, fill: 'none', 'marker-end': 'url(#arr-cold)' }));
    svg.appendChild(svgEl('path', { d: 'M 495 95 L 495 65 L 720 65', stroke: '#7dd3fc', 'stroke-width': 4, fill: 'none', 'marker-end': 'url(#arr-cold)' }));

    svg.appendChild(svgEl('rect', { x: 255, y: 95, width: 250, height: 115, rx: 8, fill: '#1e293b', stroke: '#475569', 'stroke-width': 2 }));
    svg.appendChild(svgEl('rect', { x: 262, y: 102, width: 114, height: 101, rx: 4, fill: '#4c0519', opacity: '0.7' }));
    svg.appendChild(svgEl('rect', { x: 384, y: 102, width: 114, height: 101, rx: 4, fill: '#082f49', opacity: '0.7' }));
    svg.appendChild(svgEl('line', { x1: 380, y1: 95, x2: 380, y2: 210, stroke: '#fbbf24', 'stroke-width': 4 }));
    svg.appendChild(svgEl('text', { x: 380, y: 84, 'font-size': 11, fill: '#fbbf24', 'text-anchor': 'middle', 'font-weight': 700 }, 'Исследуемая пластина (δст)'));

    svg.appendChild(svgEl('text', { x: 318, y: 122, 'font-size': 11, fill: '#fda4af', 'text-anchor': 'middle', 'font-weight': 700 }, 'Канал 1 (Гор.)'));
    svg.appendChild(svgEl('text', { x: 318, y: 140, 'font-size': 11, fill: '#f8fafc', 'text-anchor': 'middle' }, 'w₁ = ' + fmt(sim.w1_exp, 2) + ' м/с'));
    svg.appendChild(svgEl('text', { x: 318, y: 156, 'font-size': 11, fill: '#f8fafc', 'text-anchor': 'middle' }, 'Re₁ = ' + fmt(sim.Re1_exp, 0)));

    svg.appendChild(svgEl('text', { x: 442, y: 122, 'font-size': 11, fill: '#7dd3fc', 'text-anchor': 'middle', 'font-weight': 700 }, 'Канал 2 (Хол.)'));
    svg.appendChild(svgEl('text', { x: 442, y: 140, 'font-size': 11, fill: '#f8fafc', 'text-anchor': 'middle' }, 'G₂ = ' + fmt(meas.g2, 0) + ' кг/ч'));
    svg.appendChild(svgEl('text', { x: 442, y: 172, 'font-size': 10.5, fill: '#fbbf24', 'text-anchor': 'middle' }, 't̄ст = ' + fmt(0.5 * (tw1_exp + tw2_exp), 1) + ' °C'));

    if (isTC) {
      meas.tc.forEach((val, idx) => {
        const y = 114 + idx * 26;
        svg.appendChild(svgEl('circle', { cx: 380, cy: y, r: 4, fill: '#fbbf24', stroke: '#0f172a', 'stroke-width': 1.5 }));
        svg.appendChild(svgEl('line', { x1: 380, y1: y, x2: 412, y2: y, stroke: '#fbbf24', 'stroke-width': 1, 'stroke-dasharray': '2,2' }));
        svg.appendChild(svgEl('rect', { x: 412, y: y - 9, width: 66, height: 17, rx: 3, fill: '#0f172a', stroke: '#fbbf24', 'stroke-width': 1 }));
        svg.appendChild(svgEl('text', { x: 445, y: y + 3, 'font-size': 10, fill: '#fbbf24', 'text-anchor': 'middle', 'font-weight': 700 }, 'tст' + (idx + 1) + ': ' + fmt(val, 1) + '°'));
      });
    } else {
      svg.appendChild(svgEl('rect', { x: 388, y: 166, width: 110, height: 30, rx: 4, fill: '#0f172a', stroke: '#fbbf24', 'stroke-dasharray': '3,2' }));
      svg.appendChild(svgEl('text', { x: 443, y: 179, 'font-size': 9.5, fill: '#fbbf24', 'text-anchor': 'middle' }, 'Без термопар (W₁=W₂)'));
      svg.appendChild(svgEl('text', { x: 443, y: 191, 'font-size': 10, fill: '#fde047', 'text-anchor': 'middle', 'font-weight': 700 }, 'φ = α₁/α₂ = ' + fmt(sim.phi_exp, 3)));
    }

    [
      { x: 95, y: 34, c: '#fb7185', txt: "t'₁ = " + fmt(meas.t1_in, 1) + ' °C' },
      { x: 95, y: 249, c: '#fda4af', txt: 't"₁ = ' + fmt(meas.t1_out, 1) + ' °C' },
      { x: 585, y: 249, c: '#38bdf8', txt: "t'₂ = " + fmt(meas.t2_in, 1) + ' °C' },
      { x: 585, y: 34, c: '#7dd3fc', txt: 't"₂ = ' + fmt(meas.t2_out, 1) + ' °C' },
    ].forEach(b => {
      svg.appendChild(svgEl('rect', { x: b.x, y: b.y, width: 84, height: 22, rx: 4, fill: '#1e293b', stroke: b.c }));
      svg.appendChild(svgEl('text', { x: b.x + 42, y: b.y + 15, 'font-size': 11, fill: b.c, 'text-anchor': 'middle', 'font-weight': 700 }, b.txt));
    });

    svg.appendChild(svgEl('path', { d: 'M 248 65 L 248 45 L 209 45 L 209 132', stroke: '#94a3b8', 'stroke-width': 1.2, fill: 'none' }));
    svg.appendChild(svgEl('path', { d: 'M 248 242 L 248 260 L 209 260 L 209 176', stroke: '#94a3b8', 'stroke-width': 1.2, fill: 'none' }));
    svg.appendChild(svgEl('rect', { x: 186, y: 132, width: 46, height: 44, rx: 6, fill: '#0f172a', stroke: '#34d399', 'stroke-width': 1.5 }));
    svg.appendChild(svgEl('text', { x: 209, y: 148, 'font-size': 9.5, fill: '#94a3b8', 'text-anchor': 'middle' }, 'ΔP₁'));
    svg.appendChild(svgEl('text', { x: 209, y: 163, 'font-size': 10.5, fill: '#34d399', 'text-anchor': 'middle', 'font-weight': 700 }, fmt(meas.dP1_tot / 1000, 2)));
    svg.appendChild(svgEl('text', { x: 209, y: 172, 'font-size': 8.5, fill: '#94a3b8', 'text-anchor': 'middle' }, 'кПа'));

    svg.appendChild(svgEl('circle', { cx: 62, cy: 65, r: 14, fill: '#1e293b', stroke: '#fb7185', 'stroke-width': 1.5 }));
    svg.appendChild(svgEl('text', { x: 62, y: 69, 'font-size': 10, fill: '#fb7185', 'text-anchor': 'middle', 'font-weight': 700 }, 'G₁'));
    svg.appendChild(svgEl('text', { x: 62, y: 92, 'font-size': 10, fill: '#cbd5e1', 'text-anchor': 'middle' }, fmt(meas.g1, 0) + ' кг/ч'));
    host.appendChild(svg);
  }

  function renderLogPlots() {
    const area = container.querySelector('#gr-plots-area');
    area.innerHTML = '';
    if (loggedRuns.length < 2) {
      area.innerHTML = '<div style="grid-column:1/-1;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:16px;text-align:center;color:#475569;font-size:13px;">Накопите минимум <b>2–3 точки</b> при разных расходах G₁, чтобы построить логарифмические зависимости <b>lg K₀ = f(lg Re)</b>, <b>lg ξ = f(lg Re)</b> и кривую энергоэффективности <b>α = f(N₀)</b> (Рис. 104).</div>';
      return;
    }

    const nuPts = loggedRuns.map(r => ({ x: Math.log10(r.Re1_exp), y: Math.log10(r.K0_exp), label: r.idx }));
    const xiPts = loggedRuns.map(r => ({ x: Math.log10(r.Re1_exp), y: Math.log10(r.xi1_iso_exp), label: r.idx }));
    const effPts = loggedRuns.map(r => ({ x: Math.log10(r.N0_exp), y: Math.log10(r.alpha1_exp), label: r.idx }));

    const regNu = linReg(nuPts);
    const regXi = linReg(xiPts);
    const regEff = linReg(effPts);

    const A_found = regNu ? Math.pow(10, regNu.intercept) : NaN;
    const n_found = regNu ? regNu.slope : NaN;
    const B_found = regXi ? Math.pow(10, regXi.intercept) : NaN;
    const s_found = regXi ? -regXi.slope : NaN;

    function addCard(pts, reg, title, xLabel, yLabel, eqText, color) {
      const card = document.createElement('div');
      card.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;';
      const tDiv = document.createElement('div'); tDiv.style.cssText = 'font-size:13px;font-weight:700;color:#0f172a;margin-bottom:4px;'; tDiv.textContent = title;
      const eDiv = document.createElement('div'); eDiv.style.cssText = 'font-size:12px;font-weight:700;color:' + color + ';margin-bottom:6px;font-family:monospace;'; eDiv.textContent = eqText;
      card.appendChild(tDiv); card.appendChild(eDiv);

      const W = 380, H = 225, padL = 48, padR = 16, padT = 26, padB = 36;
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
      let minX = Math.min.apply(null, xs) - 0.1, maxX = Math.max.apply(null, xs) + 0.1;
      let minY = Math.min.apply(null, ys) - 0.1, maxY = Math.max.apply(null, ys) + 0.1;
      if (maxX - minX < 0.2) { minX -= 0.15; maxX += 0.15; }
      if (maxY - minY < 0.2) { minY -= 0.15; maxY += 0.15; }
      const toPxX = x => padL + ((x - minX) / (maxX - minX)) * (W - padL - padR);
      const toPxY = y => H - padB - ((y - minY) / (maxY - minY)) * (H - padT - padB);

      const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, style: 'width:100%;height:auto;background:#fff;border:1px solid #e2e8f0;border-radius:6px;' });
      svg.appendChild(svgEl('line', { x1: padL, y1: padT, x2: padL, y2: H - padB, stroke: '#94a3b8', 'stroke-width': 1.2 }));
      svg.appendChild(svgEl('line', { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: '#94a3b8', 'stroke-width': 1.2 }));
      svg.appendChild(svgEl('text', { x: padL - 8, y: padT + 8, 'font-size': 10.5, fill: '#475569', 'text-anchor': 'end' }, fmt(maxY, 2)));
      svg.appendChild(svgEl('text', { x: padL - 8, y: H - padB, 'font-size': 10.5, fill: '#475569', 'text-anchor': 'end' }, fmt(minY, 2)));
      svg.appendChild(svgEl('text', { x: padL, y: H - padB + 15, 'font-size': 10.5, fill: '#475569', 'text-anchor': 'middle' }, fmt(minX, 2)));
      svg.appendChild(svgEl('text', { x: W - padR, y: H - padB + 15, 'font-size': 10.5, fill: '#475569', 'text-anchor': 'end' }, fmt(maxX, 2)));
      svg.appendChild(svgEl('text', { x: (padL + W - padR) / 2, y: H - 6, 'font-size': 11, fill: '#1e293b', 'text-anchor': 'middle', 'font-weight': 600 }, xLabel));
      svg.appendChild(svgEl('text', { x: 14, y: (padT + H - padB) / 2, 'font-size': 11, fill: '#1e293b', 'text-anchor': 'middle', 'font-weight': 600, transform: 'rotate(-90, 14, ' + ((padT + H - padB) / 2) + ')' }, yLabel));

      if (reg) {
        svg.appendChild(svgEl('line', { x1: toPxX(minX), y1: toPxY(reg.intercept + reg.slope * minX), x2: toPxX(maxX), y2: toPxY(reg.intercept + reg.slope * maxX), stroke: color, 'stroke-width': 2.5, 'stroke-dasharray': '5,3' }));
      }
      pts.forEach(p => {
        const cx = toPxX(p.x), cy = toPxY(p.y);
        svg.appendChild(svgEl('circle', { cx: cx, cy: cy, r: 5, fill: color, stroke: '#fff', 'stroke-width': 1.5 }));
        svg.appendChild(svgEl('text', { x: cx + 7, y: cy - 5, 'font-size': 10.5, fill: '#334155', 'font-weight': 700 }, '#' + p.label));
      });
      card.appendChild(svg); area.appendChild(card);
    }

    addCard(nuPts, regNu, '1. Теплоотдача: lg K₀ = f(lg Re) (Ур. 66–67)', 'lg(Re)', 'lg(K₀)', 'Nu = ' + fmt(A_found, 3) + '·Re^' + fmt(n_found, 3) + '·Pr^0.43·(Pr/Pr_ст)^0.25 (R²=' + fmt(regNu.r2, 3) + ')', '#0284c7');
    addCard(xiPts, regXi, '2. Гидравлика: lg ξ = f(lg Re) (Ур. 37)', 'lg(Re)', 'lg(ξ)', 'ξ = ' + fmt(B_found, 2) + '·Re^(-' + fmt(s_found, 3) + ') (R²=' + fmt(regXi.r2, 3) + ')', '#e11d48');
    if (regEff) addCard(effPts, regEff, '3. Эффективность: lg α = f(lg N₀) (Рис. 104)', 'lg(N₀, Вт/м²)', 'lg(α)', 'α ~ N₀^' + fmt(regEff.slope, 3) + ' (Ур. 141–142, R²=' + fmt(regEff.r2, 3) + ')', '#059669');
  }

  function renderLogTable() {
    const tbody = container.querySelector('#gr-log-tbody');
    if (loggedRuns.length === 0) {
      tbody.innerHTML = '<tr><td colspan="13" style="color:#64748b;padding:14px;">Измените расход G₁ (например, от 250 до 3000 кг/ч) и нажмите <b>«📸 Записать точку»</b> или <b>«⚡ Серия 5 точек»</b>.</td></tr>';
      renderLogPlots();
      return;
    }
    tbody.innerHTML = loggedRuns.map(r => [
      '<tr><td><b>', r.idx, '</b></td><td>', fmt(r.meas.g1, 0), '</td>',
      '<td>', fmt(r.meas.t1_in, 1), ' / ', fmt(r.meas.t1_out, 1), '</td>',
      '<td>', fmt(r.meas.t2_in, 1), ' / ', fmt(r.meas.t2_out, 1), '</td>',
      '<td style="font-weight:700;color:#b45309;">', fmt(r.tw1_exp, 1), '</td>',
      '<td>', fmt(r.dP1_ch_exp / 1000, 2), '</td><td><b>', fmt(r.Re1_exp, 0), '</b></td>',
      '<td style="font-weight:700;color:#0369a1;">', fmt(r.mikh_exp, 3), '</td>',
      '<td>', fmt(r.alpha1_exp, 0), '</td><td>', fmt(r.Nu1_exp, 1), '</td>',
      '<td><b>', fmt(r.K0_exp, 2), '</b></td><td><b>', fmt(r.xi1_iso_exp, 3), '</b></td>',
      '<td>', fmt(r.N0_exp, 2), '</td></tr>',
    ].join('')).join('');
    renderLogPlots();
  }

  function renderManual(sim) {
    const balErr = (Math.abs(sim.Q1_meas - sim.Q2_meas) / Math.max(1, sim.Q_avg)) * 100;
    const step2Intro = currentMode === 'thermocouple'
      ? 'По показаниям 4 термопар в пластине вычисляем среднюю температуру стенки (ур. 47) и по закону Ньютона–Рихмана (ур. 46) находим α₁ (площадь <span class="gr-live-num">F₁ = ' + fmt(sim.F_ht, 2) + ' м²</span>):'
      : 'Так как водяные эквиваленты равны (<b>W₁ = W₂</b>), отношение теплоотдач φ = α₁/α₂ = <span class="gr-live-num">' + fmt(sim.phi_exp, 3) + '</span> (ур. 54), откуда по ур. (64) находим температуру стенки без термопар:';

    container.querySelector('#gr-manual-card').innerHTML = [
      '<div class="gr-sec" style="margin-top:0;">5. Пошаговая методичка испытателя (обработка замера по Барановскому)</div>',
      '<div class="gr-step"><b>Шаг 1. Тепловой баланс (Ур. 50):</b> с расходомеров <b>G₁, G₂</b> и термометров (при <span class="gr-live-num">t̄₁ = ', fmt(sim.t1_m, 1), ' °C</span> и <span class="gr-live-num">t̄₂ = ', fmt(sim.t2_m, 1), ' °C</span>):',
      '<div class="gr-formula">Q₁ = G₁·cₚ₁·(t\'₁ − t"₁) = ', fmt(sim.Q1_meas / 1000, 2), ' кВт; &nbsp; Q₂ = G₂·cₚ₂·(t"₂ − t\'₂) = ', fmt(sim.Q2_meas / 1000, 2), ' кВт &nbsp; (невязка δQ = ', fmt(balErr, 2), '%)</div></div>',
      '<div class="gr-step"><b>Шаг 2. Температура стенки t̄_ст и теплоотдача α₁ (Ур. 46–47, 64):</b> ', step2Intro,
      '<div class="gr-formula">t̄_ст1 = ', fmt(sim.tw1_exp, 2), ' °C; &nbsp; α₁ = Q_ср / [F₁·(t̄₁ − t̄_ст1)] = <b>', fmt(sim.alpha1_exp, 0), ' Вт/(м²·К)</b> &nbsp; (k = ', fmt(sim.U_meas, 0), ' Вт/(м²·К), Δt_л = ', fmt(sim.dTlm_meas, 1), ' К)</div></div>',
      '<div class="gr-step"><b>Шаг 3. Критерии подобия и поправка Михеева (Ур. 35, 66, 79–82):</b> при <span class="gr-live-num">d_э = ', fmt(sim.de * 1000, 1), ' мм</span>, <span class="gr-live-num">Pr_ж = ', fmt(sim.pm1.Pr, 2), '</span>, <span class="gr-live-num">Pr_ст = ', fmt(sim.pwm1.Pr, 2), '</span>:',
      '<div class="gr-formula">Re₁ = ', fmt(sim.Re1_exp, 0), '; &nbsp; Nu₁ = ', fmt(sim.Nu1_exp, 1), '; &nbsp; (Pr_ж/Pr_ст)^0.25 = ', fmt(sim.mikh_exp, 3), '; &nbsp; K₀ = <b>', fmt(sim.K0_exp, 2), '</b></div></div>',
      '<div class="gr-step" style="margin-bottom:0;border-left-color:#10b981;"><b>Шаг 4. Гидравлика и удельная мощность прокачки (Ур. 13–16, 37, 142):</b> после вычитания потерь в коллекторах (<span class="gr-live-num">ΔP_кан = ', fmt(sim.dP1_ch_exp / 1000, 2), ' кПа</span>):',
      '<div class="gr-formula">Eu = ', fmt(sim.Eu1_exp, 2), '; &nbsp; ξ_изо = <b>', fmt(sim.xi1_iso_exp, 3), '</b>; &nbsp; N₀ = (V₁·ΔP_кан)/F₁ = <b>', fmt(sim.N0_exp, 2), ' Вт/м²</b></div></div>',
    ].join('');
  }

  function simulateAndRender() {
    const plate = TEST_PLATES[plateEl.value];
    const g1 = Math.max(50, Math.min(5000, parseNum(g1El.value) || 800));
    const g2 = currentMode === 'equal_w' ? g1 : Math.max(50, Math.min(5000, parseNum(g2El.value) || 1100));
    const t1_in = Math.max(25, Math.min(95, parseNum(t1inEl.value) || 70));
    const t2_in = Math.max(2, Math.min(t1_in - 5, parseNum(t2inEl.value) || 15));

    container.querySelector('#gr-plate-geom').innerHTML = '<b>Паспортные размеры:</b> F₁ = ' + plate.F1_m2 + ' м², d_э = ' + plate.de_mm + ' мм, f₁ = ' + plate.f1_cm2 + ' см², L_п = ' + plate.Lp_m + ' м. <span style="color:#475569;">' + plate.desc + '</span>';

    const sim = runRigPhysics(plate, g1, g2, t1_in, t2_in, noiseEl.checked);
    lastSim = sim;

    const regimeName = sim.Re1_exp < 150 ? 'Ламинарно-переходный' : (sim.Re1_exp < 400 ? 'Переходный (Re_кр)' : 'Турбулентный');
    container.querySelector('#gr-regime-badge').textContent = 'Re₁ = ' + fmt(sim.Re1_exp, 0) + ' | ' + regimeName;
    renderRigSvg(sim);

    const tcAvg = sim.meas.tc.reduce((a, b) => a + b, 0) / sim.meas.tc.length;
    container.querySelector('#gr-gauges-panel').innerHTML = [
      '<div class="gr-g"><div class="gr-g-lbl">Горячий (t\'₁ → t"₁)</div><div class="gr-g-val g-hot">', fmt(sim.meas.t1_in, 1), ' → ', fmt(sim.meas.t1_out, 1), ' °C</div><div class="gr-g-sub">Q₁ = ', fmt(sim.Q1_meas / 1000, 2), ' кВт</div></div>',
      '<div class="gr-g"><div class="gr-g-lbl">Холодный (t\'₂ → t"₂)</div><div class="gr-g-val g-cold">', fmt(sim.meas.t2_in, 1), ' → ', fmt(sim.meas.t2_out, 1), ' °C</div><div class="gr-g-sub">Q₂ = ', fmt(sim.Q2_meas / 1000, 2), ' кВт</div></div>',
      '<div class="gr-g"><div class="gr-g-lbl">', currentMode === 'thermocouple' ? 'Термопары t̄_ст' : 'Расчётная t̄_ст1', '</div><div class="gr-g-val g-wall">', fmt(currentMode === 'thermocouple' ? tcAvg : sim.tw1_exp, 2), ' °C</div><div class="gr-g-sub">Pr_ст = ', fmt(sim.pwm1.Pr, 2), '</div></div>',
      '<div class="gr-g"><div class="gr-g-lbl">Поправка Михеева</div><div class="gr-g-val g-ok">', fmt(sim.mikh_exp, 3), '</div><div class="gr-g-sub">(Pr_ж / Pr_ст)^0.25</div></div>',
      '<div class="gr-g"><div class="gr-g-lbl">Канал ΔP_кан</div><div class="gr-g-val g-ok">', fmt(sim.dP1_ch_exp / 1000, 2), ' кПа</div><div class="gr-g-sub">N₀ = ', fmt(sim.N0_exp, 2), ' Вт/м²</div></div>',
    ].join('');

    renderManual(sim);

  container.querySelector('#btn-gr-log').addEventListener('click', () => {
    if (!lastSim) return;
    loggedRuns.push(Object.assign({}, lastSim, { idx: loggedRuns.length + 1 }));
    renderLogTable();
  });

  container.querySelector('#btn-gr-sweep').addEventListener('click', () => {
    const plate = TEST_PLATES[plateEl.value];
    const t1_in = Math.max(25, Math.min(95, parseNum(t1inEl.value) || 70));
    const t2_in = Math.max(2, Math.min(t1_in - 5, parseNum(t2inEl.value) || 15));
    const scale = plate.f1_cm2 / 18.0;
    const flows = new Array(300, 550, 950, 1600, 2600).map(f => Math.round(f * scale));

    loggedRuns = flows.map((g, i) => {
      const g2 = currentMode === 'equal_w' ? g : Math.max(Math.round(1100 * scale), g);
      return Object.assign({}, runRigPhysics(plate, g, g2, t1_in, t2_in, noiseEl.checked), { idx: i + 1 });
    });

    g1El.value = flows[flows.length - 1];
    if (currentMode === 'equal_w') g2El.value = g1El.value;
    simulateAndRender();
    renderLogTable();
  });

  container.querySelector('#btn-gr-clear').addEventListener('click', () => {
    loggedRuns = [];
    renderLogTable();
  });

  container.querySelector('#btn-gr-reveal').addEventListener('click', () => {
    const plate = TEST_PLATES[plateEl.value];
    const box = container.querySelector('#gr-reveal-box');
    box.hidden = !box.hidden;
    box.innerHTML = '<b>Паспортные уравнения Барановского для «' + plate.name + '»:</b><br>• Теплоотдача: <code>Nu = ' + plate.A + ' · Re^' + plate.n + ' · Pr^0.43 · (Pr_ж / Pr_ст)^0.25</code><br>• Гидравлика: <code>ξ = ' + plate.B + ' · Re^(−' + plate.s + ')</code>';
  });

  simulateAndRender();
}
}
