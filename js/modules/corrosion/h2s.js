import { fmt, parseNum } from '../../utils.js';

const MW = {
  H2S: 34.08,
  H2O: 18.015,
  CO2: 44.01,
  CH4: 16.04,
  N2: 28.013,
};

const ALLOYS = [
  {
    id: 'cs',
    name: 'Углеродистая сталь (09Г2С / SA-106 Gr. B)',
    group: 'Углеродистые стали (ISO 15156-2)',
    maxH2S_wet: 0.0003,
    maxCl: 100000,
    minPh: 4.5,
    maxT: 250,
    note: 'Термообработка (нормализация/отпуск), твёрдость ≤ 22 HRC (248 HV), контроль HIC/SSC при p(H₂S) ≥ 0.3 кПа во влажной среде.',
  },
  {
    id: '316ti',
    name: 'AISI 316Ti / 316L (10Х17Н13М2Т)',
    group: 'Аустенитные нерж. стали (ISO 15156-3, Табл. A.2)',
    maxH2S_wet: 0.1,
    maxCl: 50,
    minPh: 4.5,
    maxT: 60,
    note: 'Закалка на твёрдый раствор, твёрдость ≤ 22 HRC. При T > 60 °C и наличии Cl⁻ высок риск Cl-SCC!',
  },
  {
    id: '2205',
    name: 'Duplex 2205 (03Х22Н6М2 / UNS S31803)',
    group: 'Дуплексные стали (ISO 15156-3, Табл. A.24)',
    maxH2S_wet: 0.02,
    maxCl: 5000,
    minPh: 4.0,
    maxT: 150,
    note: 'Строгое ограничение p(H₂S) ≤ 0.02 МПа (3 psi) во влажной среде! Твёрдость ≤ 28 HRC, баланс фаз 40–60%.',
  },
  {
    id: '2507',
    name: 'Super Duplex 2507 (03Х25Н7М4 / UNS S32750)',
    group: 'Супердуплексные стали (ISO 15156-3, Табл. A.25)',
    maxH2S_wet: 0.02,
    maxCl: 50000,
    minPh: 3.5,
    maxT: 180,
    note: 'Высокая стойкость к хлоридному питтингу (PREN > 40), но предел p(H₂S) ≤ 0.02 МПа (3 psi) во влажной среде. Твёрдость ≤ 32 HRC.',
  },
  {
    id: '904l',
    name: 'Alloy 904L (06ХН28МДТ / UNS N08904)',
    group: 'Высоколегированные аустенитные (ISO 15156-3, Табл. A.8)',
    maxH2S_wet: 0.1,
    maxCl: 5000,
    minPh: 3.5,
    maxT: 120,
    note: 'Закалка на твёрдый раствор, твёрдость ≤ 22–35 HRC (по Табл. A.8). Хорошая стойкость к H₂S + Cl⁻.',
  },
  {
    id: '254smo',
    name: '254 SMO (01Х20Н18М6АФ / UNS S31254)',
    group: 'Супераустенитные 6Mo стали (ISO 15156-3, Табл. A.8)',
    maxH2S_wet: 0.1,
    maxCl: 20000,
    minPh: 3.0,
    maxT: 130,
    note: 'Супераустенитная 6Mo сталь (PREN ~43). Закалка на твёрдый раствор, твёрдость ≤ 35 HRC.',
  },
  {
    id: '825',
    name: 'Alloy 825 (ХН38ВТ / UNS N08825)',
    group: 'Никелевые сплавы (ISO 15156-3, Табл. A.13)',
    maxH2S_wet: 1.5,
    maxCl: 100000,
    minPh: 2.5,
    maxT: 200,
    note: 'Отожжённое состояние, твёрдость ≤ 35 HRC. Надёжный выбор для высоких p(H₂S), T и хлоридов (без S⁰).',
  },
];

function waterDewPointC(pH2O_MPa) {
  if (pH2O_MPa <= 0) return -273.15;
  const p_mmHg = (pH2O_MPa * 1e6) / 133.322;
  if (p_mmHg <= 0.1) return -40;
  const isHigh = p_mmHg > 760;
  const A = isHigh ? 8.14019 : 8.07131;
  const B = isHigh ? 1810.94 : 1730.63;
  const C = isHigh ? 244.485 : 233.426;
  return B / (A - Math.log10(p_mmHg)) - C;
}

export function renderH2S(container) {
  const html = [
    '<style>',
    '.h2s-grid { display: grid; grid-template-columns: 350px 1fr; gap: 20px; align-items: start; }',
    '@media (max-width: 920px) { .h2s-grid { grid-template-columns: 1fr; } }',
    '.h2s-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); }',
    '.h2s-sec { font-size: 13.5px; font-weight: 700; color: var(--primary); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; }',
    '.h2s-sec:first-child { margin-top: 0; }',
    '.h2s-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.h2s-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(155px, 1fr)); gap: 12px; margin-bottom: 16px; }',
    '.h2s-kpi { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }',
    '.h2s-kpi-lbl { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }',
    '.h2s-kpi-val { font-size: 18px; font-weight: 700; color: var(--primary); }',
    '.h2s-kpi-sub { font-size: 11.5px; color: #64748b; margin-top: 2px; }',
    '.h2s-banner { padding: 14px 16px; border-radius: 8px; margin-bottom: 16px; font-size: 14px; line-height: 1.5; border: 1px solid transparent; }',
    '.h2s-dry { background: #dcfce7; color: #166534; border-color: #bbf7d0; }',
    '.h2s-mild { background: #fef9c3; color: #854d0e; border-color: #fde047; }',
    '.h2s-sour { background: #fee2e2; color: #991b1b; border-color: #fecaca; }',
    '.h2s-tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }',
    '.h2s-tbl th { background: #334155; color: #fff; padding: 9px 10px; text-align: left; font-weight: 600; border: 1px solid #475569; }',
    '.h2s-tbl td { padding: 9px 10px; border: 1px solid #e2e8f0; vertical-align: top; }',
    '.h2s-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.b-ok { display: inline-block; padding: 3px 8px; border-radius: 4px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 12px; white-space: nowrap; }',
    '.b-warn { display: inline-block; padding: 3px 8px; border-radius: 4px; background: #fef9c3; color: #854d0e; font-weight: 700; font-size: 12px; white-space: nowrap; }',
    '.b-no { display: inline-block; padding: 3px 8px; border-radius: 4px; background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 12px; white-space: nowrap; }',
    '.tq-box { width: 100%; min-height: 170px; font-family: monospace; font-size: 12.5px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; background: #f8fafc; color: #1e293b; resize: vertical; line-height: 1.45; box-sizing: border-box; }',
    '.tq-btns { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }',
    '</style>',
    '<div class="h2s-grid">',
    '<div class="h2s-card">',
    '<div class="h2s-sec">1. Параметры процесса</div>',
    '<div class="h2s-row2">',
    '<div class="field"><label>Давление, МПа (абс.)</label><input type="number" id="h2s-p" step="any" value="2.5"></div>',
    '<div class="field"><label>Рабочая T, °C</label><input type="number" id="h2s-t-op" step="any" value="45"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Мин. температура стенки / пуска, °C</label><input type="number" id="h2s-t-min" step="any" value="25"></div>',
    '<div class="h2s-sec">2. Состав газа</div>',
    '<div class="field"><label>Тип задания долей</label><select id="h2s-frac-type"><option value="mol" selected>Мольные / объёмные (% мол.)</option><option value="mass">Массовые (% мас.)</option></select></div>',
    '<div class="h2s-row2" style="margin-top:10px;">',
    '<div class="field"><label>H₂S (%)</label><input type="number" id="h2s-c-h2s" step="any" value="1.5"></div>',
    '<div class="field"><label>H₂O (%)</label><input type="number" id="h2s-c-h2o" step="any" value="0.4"></div>',
    '</div>',
    '<div class="h2s-row2" style="margin-top:10px;">',
    '<div class="field"><label>CO₂ (%)</label><input type="number" id="h2s-c-co2" step="any" value="3.0"></div>',
    '<div class="field"><label>CH₄ / УВ (%)</label><input type="number" id="h2s-c-ch4" step="any" value="90.0"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>N₂ / инерты (%)</label><input type="number" id="h2s-c-n2" step="any" value="5.1"></div>',
    '<div class="h2s-sec">3. Химия водной фазы</div>',
    '<div class="h2s-row2">',
    '<div class="field"><label>Хлориды Cl⁻, ppm</label><input type="number" id="h2s-cl" step="any" value="200"></div>',
    '<div class="field"><label>pH водной фазы</label><input type="number" id="h2s-ph" step="0.1" value="4.5"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Режим оценки NACE</label><select id="h2s-force-wet"><option value="auto" selected>Авто (по точке росы и T мин.)</option><option value="wet">Принудительно ВЛАЖНЫЙ (пуск / останов)</option></select></div>',
    '<button type="button" class="btn btn-primary" id="btn-h2s-calc" style="margin-top:18px;width:100%;">Рассчитать стойкость по NACE</button>',
    '</div>',
    '<div class="h2s-card" id="h2s-results-area"></div>',
    '</div>',
    '<details class="pren-box" style="margin-top:20px;">',
    '<summary class="pren-title">📘 Справочная информация: Критерии NACE MR0175 / ISO 15156 и MR0103</summary>',
    '<ul style="font-size:13px;color:var(--text-muted);line-height:1.6;margin-top:10px;padding-left:20px;">',
    '<li><b>Влажная среда (Wet Service):</b> Механизм H₂S-SSC протекает только при наличии жидкой водной фазы. Если T стенки выше точки росы с запасом ≥ 5 °C (включая пуск/останов), среда считается сухой.</li>',
    '<li><b>Порог кислой среды (ISO 15156-2):</b> Для углеродистых сталей среда кислая при наличии жидкой воды и p(H₂S) ≥ 0.3 кПа (0.0003 МПа / 0.05 psi).</li>',
    '<li><b>Сплавы (ISO 15156-3):</b> Стойкость зависит от p(H₂S), T, Cl⁻ и pH. Дуплексные стали (2205, 2507) имеют жёсткий предел p(H₂S) ≤ 20 кПа (3 psi) во влажной среде.</li>',
    '</ul></details>',
  ].join('');

  container.innerHTML = html;
  document.getElementById('btn-h2s-calc').addEventListener('click', runH2SCalc);

  function runH2SCalc() {
    const P_MPa = parseNum(document.getElementById('h2s-p').value);
    const T_op = parseNum(document.getElementById('h2s-t-op').value);
    const T_min = parseNum(document.getElementById('h2s-t-min').value);
    const fracType = document.getElementById('h2s-frac-type').value;

    const rawH2S = Math.max(0, parseNum(document.getElementById('h2s-c-h2s').value) || 0);
    const rawH2O = Math.max(0, parseNum(document.getElementById('h2s-c-h2o').value) || 0);
    const rawCO2 = Math.max(0, parseNum(document.getElementById('h2s-c-co2').value) || 0);
    const rawCH4 = Math.max(0, parseNum(document.getElementById('h2s-c-ch4').value) || 0);
    const rawN2 = Math.max(0, parseNum(document.getElementById('h2s-c-n2').value) || 0);

    const cl = Math.max(0, parseNum(document.getElementById('h2s-cl').value) || 0);
    const ph = parseNum(document.getElementById('h2s-ph').value);
    const forceWet = document.getElementById('h2s-force-wet').value;

    if (!isFinite(P_MPa) || P_MPa <= 0 || !isFinite(T_op) || !isFinite(T_min) || !isFinite(ph)) {
      return alert('Проверьте корректность ввода давления, температур и pH.');
    }

    const sumRaw = rawH2S + rawH2O + rawCO2 + rawCH4 + rawN2;
    if (sumRaw <= 0) return alert('Сумма компонентов газа должна быть больше 0.');

    const fH2S = rawH2S / sumRaw;
    const fH2O = rawH2O / sumRaw;
    const fCO2 = rawCO2 / sumRaw;
    const fCH4 = rawCH4 / sumRaw;
    const fN2 = rawN2 / sumRaw;

    let yH2S, yH2O, yCO2;
    if (fracType === 'mol') {
      yH2S = fH2S;
      yH2O = fH2O;
      yCO2 = fCO2;
    } else {
      const nH2S = fH2S / MW.H2S;
      const nH2O = fH2O / MW.H2O;
      const nCO2 = fCO2 / MW.CO2;
      const nCH4 = fCH4 / MW.CH4;
      const nN2 = fN2 / MW.N2;
      const nTot = nH2S + nH2O + nCO2 + nCH4 + nN2;
      yH2S = nH2S / nTot;
      yH2O = nH2O / nTot;
      yCO2 = nCO2 / nTot;
    }

    const pH2S_MPa = P_MPa * yH2S;
    const pH2S_kPa = pH2S_MPa * 1000;
    const pH2S_psi = pH2S_MPa * 145.038;
    const pH2O_MPa = P_MPa * yH2O;
    const pCO2_MPa = P_MPa * yCO2;

    const T_dew = yH2O > 0 ? waterDewPointC(pH2O_MPa) : -100;
    const marginMin = T_min - T_dew;
    const isCondensing = yH2O > 0 && T_min <= T_dew + 5;
    const isWet = forceWet === 'wet' || isCondensing;
    const isSour = pH2S_kPa >= 0.3;

    let bClass = 'h2s-dry';
    let rTitle = '';
    let rDesc = '';

    if (!isWet) {
      bClass = 'h2s-dry';
      rTitle = '✅ СУХОЙ ГАЗ (Dry Service) — конденсация влаги не ожидается';
      rDesc = 'Мин. температура стенки (' + fmt(T_min, 1) + ' °C) выше точки росы (' + (yH2O > 0 ? fmt(T_dew, 1) + ' °C' : 'влаги нет') + '). Без жидкой воды H₂S-SSC не протекает, но учитывайте пуск/останов.';
    } else if (!isSour) {
      bClass = 'h2s-mild';
      rTitle = '⚠️ ВЛАЖНАЯ СРЕДА, но p(H₂S) < 0.3 кПа (ниже порога NACE)';
      rDesc = 'Возможна конденсация влаги, но p(H₂S) = ' + fmt(pH2S_kPa, 3) + ' кПа ниже порога 0.3 кПа (0.05 psi) по NACE MR0175. Контролируйте CO₂-коррозию и питтинг.';
    } else {
      bClass = 'h2s-sour';
      rTitle = '🚨 КИСЛАЯ ВЛАЖНАЯ СРЕДА (Wet Sour Service — действует NACE MR0175 / ISO 15156)';
      rDesc = 'Возможна конденсация воды при p(H₂S) = ' + fmt(pH2S_kPa, 2) + ' кПа (' + fmt(pH2S_psi, 2) + ' psi) ≥ 0.3 кПа. Обязательно исполнение по NACE MR0175 / ISO 15156.';
    }

    const evaluated = ALLOYS.map(a => {
      if (!isWet) {
        if (T_op > a.maxT) {
          return { ...a, cls: 'b-warn', st: '⚠️ Превышение T', reason: 'Рабочая T (' + T_op + ' °C) выше рекомендуемой (' + a.maxT + ' °C).' };
        }
        return { ...a, cls: 'b-ok', st: '✅ Подходит (сухо)', reason: 'В сухой фазе риск H₂S-SSC отсутствует; рекомендован контроль на пуск/останов.' };
      }

      const reasons = [];
      let fail = false;
      let warn = false;

      if (a.id === 'cs') {
        if (isSour) {
          warn = true;
          reasons.push('p(H₂S) ≥ 0.3 кПа: требуется сталь HIC/SSC-стойкого исполнения (≤ 22 HRC); при p(CO₂) = ' + fmt(pCO2_MPa * 1000, 1) + ' кПа высок риск CO₂-коррозии.');
        } else {
          reasons.push('p(H₂S) < 0.3 кПа; контролировать CO₂-коррозию.');
        }
        if (ph < a.minPh) {
          fail = true;
          reasons.push('Низкий pH (' + ph + ' < ' + a.minPh + ') вызывает интенсивную общую коррозию.');
        }
      } else {
        if (pH2S_MPa > a.maxH2S_wet) {
          fail = true;
          reasons.push('Превышен предел p(H₂S): ' + fmt(pH2S_MPa, 4) + ' > ' + a.maxH2S_wet + ' МПа.');
        }
        if (cl > a.maxCl) {
          fail = true;
          reasons.push('Превышены хлориды Cl⁻: ' + cl + ' > ' + a.maxCl + ' ppm.');
        }
        if (ph < a.minPh) {
          fail = true;
          reasons.push('Низкий pH: ' + ph + ' < ' + a.minPh + '.');
        }
        if (T_op > a.maxT) {
          fail = true;
          reasons.push('Температура ' + T_op + ' °C > ' + a.maxT + ' °C.');
        }
      }

      if (fail) return { ...a, cls: 'b-no', st: '❌ Не рекомендуется', reason: reasons.join(' ') };
      if (warn) return { ...a, cls: 'b-warn', st: '⚠️ С ограничениями', reason: reasons.join(' ') };
      return { ...a, cls: 'b-ok', st: '✅ Соответствует NACE', reason: 'В пределах допусков ISO 15156-3 (Cl⁻ ≤ ' + a.maxCl + ' ppm, pH ≥ ' + a.minPh + ', T ≤ ' + a.maxT + ' °C).' };
    });

    const okNames = evaluated.filter(x => x.cls === 'b-ok').map(x => x.name);
    const recText = okNames.length ? okNames.join('; ') : 'Требуются никелевые сплавы класса Hastelloy C-276 или осушка газа.';

    const tqLines = [
      'ОБОСНОВАНИЕ ВЫБОРА МАТЕРИАЛОВ (NACE MR0175 / ISO 15156)',
      '1. Параметры среды:',
      '   - Давление: ' + fmt(P_MPa, 3) + ' МПа (абс.); T раб / T мин: ' + fmt(T_op, 1) + ' / ' + fmt(T_min, 1) + ' °C',
      '   - Состав (мол.): H2S = ' + fmt(yH2S * 100, 3) + '%, H2O = ' + fmt(yH2O * 100, 3) + '%, CO2 = ' + fmt(yCO2 * 100, 2) + '%',
      '   - Парц. давления: p(H2S) = ' + fmt(pH2S_kPa, 3) + ' кПа (' + fmt(pH2S_psi, 3) + ' psi); p(CO2) = ' + fmt(pCO2_MPa * 1000, 2) + ' кПа',
      '   - Точка росы воды: ' + (yH2O > 0 ? fmt(T_dew, 1) + ' °C (запас до T_мин: ' + fmt(marginMin, 1) + ' °C)' : 'влаги нет'),
      '   - Водная фаза: Cl- = ' + cl + ' ppm, pH = ' + ph,
      '2. Статус среды: ' + (isWet ? 'Влажная' : 'Сухая') + '; ' + (isWet && isSour ? 'Кислая среда NACE (p(H2S) >= 0.3 кПа)' : 'Вне зоны обязательного SSC'),
      '3. Рекомендуемые материалы: ' + recText,
      '4. Требования: закалка на твёрдый раствор (аустенитные), твёрдость <= 22 HRC, продувка сухим N2 при пуске/останове.'
    ].join('\n');

    const rowsHtml = evaluated.map(a =>
      '<tr><td><b>' + a.name + '</b><br><span style="font-size:11.5px;color:#64748b;">' + a.group + '</span></td>' +
      '<td><span class="' + a.cls + '">' + a.st + '</span></td>' +
      '<td>' + a.reason + '<br><span style="font-size:11.5px;color:#475569;"><i>' + a.note + '</i></span></td></tr>'
    ).join('');

    document.getElementById('h2s-results-area').innerHTML =
      '<div class="h2s-kpis">' +
        '<div class="h2s-kpi"><div class="h2s-kpi-lbl">Парц. давление p(H₂S)</div><div class="h2s-kpi-val">' + fmt(pH2S_kPa, 2) + ' кПа</div><div class="h2s-kpi-sub">' + fmt(pH2S_MPa, 4) + ' МПа / ' + fmt(pH2S_psi, 2) + ' psi</div></div>' +
        '<div class="h2s-kpi"><div class="h2s-kpi-lbl">Точка росы воды</div><div class="h2s-kpi-val">' + (yH2O > 0 ? fmt(T_dew, 1) + ' °C' : 'Нет H₂O') + '</div><div class="h2s-kpi-sub">Запас: ' + (yH2O > 0 ? fmt(marginMin, 1) + ' °C' : '—') + '</div></div>' +
        '<div class="h2s-kpi"><div class="h2s-kpi-lbl">Парц. давление p(CO₂)</div><div class="h2s-kpi-val">' + fmt(pCO2_MPa * 1000, 1) + ' кПа</div><div class="h2s-kpi-sub">' + fmt(pCO2_MPa, 4) + ' МПа</div></div>' +
        '<div class="h2s-kpi"><div class="h2s-kpi-lbl">Доля H₂S (мол.)</div><div class="h2s-kpi-val">' + fmt(yH2S * 100, 3) + ' %</div><div class="h2s-kpi-sub">' + fmt(yH2S * 1e6, 0) + ' ppmv</div></div>' +
      '</div>' +
      '<div class="h2s-banner ' + bClass + '"><b>' + rTitle + '</b><br>' + rDesc + '</div>' +
      '<div class="h2s-sec">Оценка материалов (ASTM / EN / ГОСТ)</div>' +
      '<div style="overflow-x:auto;"><table class="h2s-tbl"><thead><tr><th>Марка стали / сплава</th><th>Статус NACE</th><th>Обоснование и требования</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
      '<div class="h2s-sec" style="margin-top:20px;">Готовый текст для технического запроса (TQ)</div>' +
      '<textarea class="tq-box" id="h2s-tq-box" readonly>' + tqLines + '</textarea>' +
      '<div class="tq-btns"><button type="button" class="btn btn-primary" id="btn-h2s-copy">📋 Копировать текст TQ</button><button type="button" class="btn btn-secondary" id="btn-h2s-print" style="background:#f1f5f9;">🖨️ Печать отчёта</button></div>';

    document.getElementById('btn-h2s-copy').addEventListener('click', async () => {
      const box = document.getElementById('h2s-tq-box');
      try {
        await navigator.clipboard.writeText(box.value);
        const btn = document.getElementById('btn-h2s-copy');
        const old = btn.textContent;
        btn.textContent = '✅ Скопировано!';
        setTimeout(() => { btn.textContent = old; }, 2000);
      } catch {
        box.select();
        document.execCommand('copy');
      }
    });

    document.getElementById('btn-h2s-print').addEventListener('click', () => window.print());
  }

  runH2SCalc();
}
