import { fmt, parseNum } from '../../utils.js';

const MW = { H2S: 34.08, H2O: 18.015, CO2: 44.01, CH4: 16.04, N2: 28.013 };

const ALLOYS = [
  {
    id: 'cs',
    name: 'Углеродистая сталь (HIC/SSC)',
    naceRef: 'ISO 15156-2, п. 6–8, Прил. A.2 и B (NACE TM0284)',
    astm: 'SA-106 Gr. B',
    en: 'P265GH',
    gost: '09Г2С',
    pren: '—',
    maxH2S_wet: 0.0003,
    maxCl: 100000,
    minPh: 4.5,
    maxT: 250,
    note: 'Нормализация/PWHT, твёрдость ≤ 22 HRC (248 HV10), Ni < 1%, контроль HIC/SWC по NACE TM0284 при p(H₂S) ≥ 0.3 кПа во влажной среде.',
  },
  {
    id: 'p355nl',
    name: 'Сталь P355NL1 / P355NL2 (мелкозерн.)',
    naceRef: 'ISO 15156-2, п. 7–8, Прил. A.2 и B (NACE TM0284)',
    astm: 'SA-516 Gr. 70',
    en: '1.0566 / 1.1106',
    gost: '09Г2С (кат. 12–17)',
    pren: '—',
    maxH2S_wet: 0.0003,
    maxCl: 100000,
    minPh: 4.5,
    maxT: 250,
    note: 'Нормализованная мелкозернистая сталь (EN 10028-3) для низких T (до -40/-50 °C). P355NL2 (1.1106) имеет пониженное содержание S и P — предпочтительна для HIC/SSC (≤ 22 HRC, PWHT).',
  },
  {
    id: '316ti',
    name: 'AISI 316Ti / 316L',
    naceRef: 'ISO 15156-3, Прил. A, п. A.2, Табл. A.2',
    astm: 'UNS S31635',
    en: '1.4571',
    gost: '10Х17Н13М2Т',
    pren: '24',
    maxH2S_wet: 0.1,
    maxCl: 50,
    minPh: 4.5,
    maxT: 60,
    note: 'Аустенитная структура (ГЦК): допускает p(H₂S) до 100 кПа (15 psi) при T ≤ 60 °C, закалке на тв. раствор и ≤ 22 HRC, но чувствительна к питтингу при Cl⁻ > 50–100 ppm.',
  },
  {
    id: '2205',
    name: 'Duplex 2205',
    naceRef: 'ISO 15156-3, Прил. A, п. A.7, Табл. A.24',
    astm: 'UNS S31803',
    en: '1.4462',
    gost: '03Х22Н6М2',
    pren: '35',
    maxH2S_wet: 0.01,
    maxCl: 5000,
    minPh: 4.0,
    maxT: 150,
    note: 'Строгий лимит p(H₂S) ≤ 10 кПа (1.5 psi в актуал. ред.; до 20 кПа в ранних ред.) из-за водородного охрупчивания феррита! ≤ 28 HRC, феррит 40–60%.',
  },
  {
    id: '2507',
    name: 'Super Duplex 2507',
    naceRef: 'ISO 15156-3, Прил. A, п. A.7, Табл. A.25',
    astm: 'UNS S32750',
    en: '1.4410',
    gost: '03Х25Н7М4',
    pren: '42',
    maxH2S_wet: 0.02,
    maxCl: 50000,
    minPh: 3.5,
    maxT: 180,
    note: 'Высокий PREN > 40 защищает от Cl⁻, но по Табл. A.25 предел p(H₂S) ≤ 20 кПа (3.0 psi) во влажной среде из-за ферритной фазы. ≤ 32 HRC, феррит 35–65%.',
  },
  {
    id: '904l',
    name: 'Alloy 904L',
    naceRef: 'ISO 15156-3, Прил. A, п. A.3, Табл. A.8',
    astm: 'UNS N08904',
    en: '1.4539',
    gost: '06ХН28МДТ',
    pren: '34',
    maxH2S_wet: 0.1,
    maxCl: 5000,
    minPh: 3.5,
    maxT: 120,
    note: 'Высоколегированная аустенитная сталь: закалка на твёрдый раствор, твёрдость ≤ 22–35 HRC (по Табл. A.8). Стойка к сочетанию H₂S + Cl⁻.',
  },
  {
    id: '254smo',
    name: '254 SMO (6Mo)',
    naceRef: 'ISO 15156-3, Прил. A, п. A.3, Табл. A.8',
    astm: 'UNS S31254',
    en: '1.4547',
    gost: '01Х20Н18М6АФ',
    pren: '43',
    maxH2S_wet: 0.1,
    maxCl: 20000,
    minPh: 3.0,
    maxT: 130,
    note: 'Супераустенитная 6Mo сталь (PREN ~43). Закалка на твёрдый раствор, твёрдость ≤ 35 HRC.',
  },
  {
    id: '825',
    name: 'Alloy 825',
    naceRef: 'ISO 15156-3, Прил. A, п. A.4, Табл. A.13',
    astm: 'UNS N08825',
    en: '2.4858',
    gost: 'ХН38ВТ',
    pren: '32',
    maxH2S_wet: 1.5,
    maxCl: 100000,
    minPh: 2.5,
    maxT: 200,
    note: 'Никель-железо-хромовый сплав: отожжённое состояние, ≤ 35 HRC. Высокие p(H₂S), T и Cl⁻ (при отсутствии элементарной серы S⁰).',
  },
  {
    id: 'c276',
    name: 'Hastelloy C-276',
    naceRef: 'ISO 15156-3, Прил. A, п. A.4, Табл. A.14',
    astm: 'UNS N10276',
    en: '2.4819',
    gost: 'ХН65МВУ',
    pren: '69',
    maxH2S_wet: 10.0,
    maxCl: 200000,
    minPh: 1.0,
    maxT: 250,
    note: 'Никель-молибден-хромовый сплав: отожжённое состояние, ≤ 35 HRC. Максимальная стойкость к H₂S, Cl⁻, низкому pH и элементарной сере S⁰.',
  },
  {
    id: 'ti-gr2',
    name: 'Titanium Grade 2 / Gr. 12',
    naceRef: 'ISO 15156-3, Прил. A, п. A.11, Табл. A.35 / A.36',
    astm: 'UNS R50400',
    en: '3.7035',
    gost: 'ВТ1-0',
    pren: '—',
    maxH2S_wet: 10.0,
    maxCl: 200000,
    minPh: 2.0,
    maxT: 250,
    note: 'Высокая стойкость к H₂S и Cl⁻, но избегать гальванической пары со сталью и безводного метанола (риск водородного охрупчивания).',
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
  container.innerHTML = [
    '<style>',
    '.h2s-grid { display: grid; grid-template-columns: 340px 1fr; gap: 20px; align-items: start; }',
    '@media (max-width: 960px) { .h2s-grid { grid-template-columns: 1fr; } }',
    '.h2s-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); }',
    '.h2s-sec { font-size: 13px; font-weight: 700; color: var(--primary); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.h2s-sec:first-child { margin-top: 0; }',
    '.h2s-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.pipe-hero { background: linear-gradient(135deg, #060b19 0%, #0f172a 100%); color: #f8fafc; border-radius: 12px; padding: 18px 20px; margin-bottom: 16px; position: relative; overflow: hidden; border: 1px solid #1e293b; }',
    '.pipe-top { display: flex; justify-content: space-between; align-items: center; font-size: 13.5px; font-weight: 600; margin-bottom: 10px; gap: 10px; flex-wrap: wrap; }',
    '.pipe-dots { border-top: 3px dashed #334155; margin: 6px 0; opacity: 0.7; }',
    '.pipe-mid { display: flex; justify-content: space-between; align-items: flex-end; position: relative; z-index: 2; padding: 8px 0 4px; gap: 12px; flex-wrap: wrap; }',
    '.pipe-stat-main { font-size: 17px; font-weight: 700; color: #fff; }',
    '.pipe-stat-sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }',
    '.pipe-svg { width: 100%; height: 44px; display: block; margin-top: -10px; }',
    '@keyframes waveShift { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }',
    '.wave-anim { animation: waveShift 6s linear infinite; }',
    '.verdict-bar { display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 10px; margin-bottom: 16px; border: 1px solid transparent; flex-wrap: wrap; }',
    '.v-dry { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }',
    '.v-mild { background: #fefce8; border-color: #fde047; color: #854d0e; }',
    '.v-sour { background: #fef2f2; border-color: #fecaca; color: #991b1b; }',
    '.h2s-tbl { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 8px; }',
    '.h2s-tbl th { background: #1e293b; color: #fff; padding: 9px 8px; text-align: left; font-weight: 600; border: 1px solid #334155; white-space: nowrap; }',
    '.h2s-tbl td { padding: 9px 8px; border: 1px solid #e2e8f0; vertical-align: top; }',
    '.h2s-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.nace-tag { display: inline-block; margin-top: 3px; padding: 2px 6px; background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; border-radius: 4px; font-size: 11px; font-weight: 600; }',
    '.mono-code { font-family: monospace; font-size: 12px; color: #334155; white-space: nowrap; }',
    '.b-ok { display: inline-block; padding: 3px 8px; border-radius: 99px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.b-warn { display: inline-block; padding: 3px 8px; border-radius: 99px; background: #fef9c3; color: #854d0e; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.b-no { display: inline-block; padding: 3px 8px; border-radius: 99px; background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.tq-box { width: 100%; min-height: 165px; font-family: monospace; font-size: 12px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; background: #f8fafc; color: #1e293b; resize: vertical; line-height: 1.45; box-sizing: border-box; }',
    '.tq-btns { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }',
    '</style>',
    '<div class="h2s-grid">',
    '<div class="h2s-card">',
    '<div class="h2s-sec">1. Параметры процесса</div>',
    '<div class="h2s-row2">',
    '<div class="field"><label>Давление, МПа (абс.)</label><input type="number" id="h2s-p" step="any" value="2.5"></div>',
    '<div class="field"><label>Рабочая T, °C</label><input type="number" id="h2s-t-op" step="any" value="45"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Мин. T стенки, °C <span style="font-weight:400;color:#64748b;">(пусто = T раб.)</span></label><input type="number" id="h2s-t-min" step="any" value="25" placeholder="= Рабочая T"></div>',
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
    '<div class="h2s-sec">3. Водная фаза (опционально)</div>',
    '<div class="h2s-row2">',
    '<div class="field"><label>Хлориды Cl⁻, ppm</label><input type="number" id="h2s-cl" step="any" value="200" placeholder="0"></div>',
    '<div class="field"><label>pH <span style="font-weight:400;color:#64748b;">(пусто = 4.5)</span></label><input type="number" id="h2s-ph" step="0.1" value="4.5" placeholder="4.5"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Тепловой режим потока</label><select id="h2s-force-wet"><option value="auto" selected>Авто (по точке росы и T мин.)</option><option value="wet">Принудительно ВЛАЖНЫЙ (пуск / конденсация)</option></select></div>',
    '<button type="button" class="btn btn-primary" id="btn-h2s-calc" style="margin-top:18px;width:100%;">Рассчитать стойкость по NACE</button>',
    '</div>',
    '<div class="h2s-card" id="h2s-results-area"></div>',
    '</div>',
  ].join('');
  document.getElementById('btn-h2s-calc').addEventListener('click', runH2SCalc);

  function runH2SCalc() {
    const P_MPa = parseNum(document.getElementById('h2s-p').value);
    const T_op = parseNum(document.getElementById('h2s-t-op').value);
    if (!isFinite(P_MPa) || P_MPa <= 0 || !isFinite(T_op)) {
      return alert('Укажите корректное рабочее давление (> 0) и рабочую температуру.');
    }

    const rawTmin = parseNum(document.getElementById('h2s-t-min').value);
    const tMinDef = !isFinite(rawTmin);
    const T_min = tMinDef ? T_op : rawTmin;

    const rawPh = parseNum(document.getElementById('h2s-ph').value);
    const phDef = !isFinite(rawPh);
    const ph = phDef ? 4.5 : rawPh;

    const cl = Math.max(0, parseNum(document.getElementById('h2s-cl').value) || 0);
    const fracType = document.getElementById('h2s-frac-type').value;
    const forceWet = document.getElementById('h2s-force-wet').value;

    const rawH2S = Math.max(0, parseNum(document.getElementById('h2s-c-h2s').value) || 0);
    const rawH2O = Math.max(0, parseNum(document.getElementById('h2s-c-h2o').value) || 0);
    const rawCO2 = Math.max(0, parseNum(document.getElementById('h2s-c-co2').value) || 0);
    const rawCH4 = Math.max(0, parseNum(document.getElementById('h2s-c-ch4').value) || 0);
    const rawN2 = Math.max(0, parseNum(document.getElementById('h2s-c-n2').value) || 0);

    const sumRaw = rawH2S + rawH2O + rawCO2 + rawCH4 + rawN2;
    if (sumRaw <= 0) return alert('Сумма компонентов газа должна быть больше 0.');

    const fH2S = rawH2S / sumRaw, fH2O = rawH2O / sumRaw, fCO2 = rawCO2 / sumRaw;
    const fCH4 = rawCH4 / sumRaw, fN2 = rawN2 / sumRaw;

    let yH2S, yH2O, yCO2;
    if (fracType === 'mol') {
      yH2S = fH2S; yH2O = fH2O; yCO2 = fCO2;
    } else {
      const nH2S = fH2S / MW.H2S, nH2O = fH2O / MW.H2O, nCO2 = fCO2 / MW.CO2;
      const nCH4 = fCH4 / MW.CH4, nN2 = fN2 / MW.N2;
      const nTot = nH2S + nH2O + nCO2 + nCH4 + nN2;
      yH2S = nH2S / nTot; yH2O = nH2O / nTot; yCO2 = nCO2 / nTot;
    }

    const pH2S_MPa = P_MPa * yH2S, pH2S_kPa = pH2S_MPa * 1000, pH2S_psi = pH2S_MPa * 145.038;
    const pH2O_MPa = P_MPa * yH2O, pCO2_MPa = P_MPa * yCO2;
    const T_dew = yH2O > 0 ? waterDewPointC(pH2O_MPa) : -100;
    const marginMin = T_min - T_dew;
    const isWet = forceWet === 'wet' || (yH2O > 0 && T_min <= T_dew + 5);
    const isSour = pH2S_kPa >= 0.3;

    const waveColor = !isWet ? '#10b981' : isSour ? '#f43f5e' : '#f59e0b';
    const phaseBadge = !isWet ? 'Перегретый сухой газ' : 'Влажный / Конденсация влаги';
    const vClass = !isWet ? 'v-dry' : !isSour ? 'v-mild' : 'v-sour';
    const vTitle = !isWet
      ? 'СУХОЙ ГАЗ (Dry Service) — конденсация влаги не ожидается'
      : !isSour
      ? 'ВЛАЖНАЯ СРЕДА, но p(H₂S) < 0.3 кПа (ниже порога NACE MR0175-2, п. 6)'
      : 'КИСЛАЯ СРЕДА (SOUR SERVICE) — превышен порог NACE MR0175-2 (0.3 кПа / 0.05 psia)';

    const evaluated = ALLOYS.map(a => {
      if (!isWet) {
        if (T_op > a.maxT) return { ...a, cls: 'b-warn', st: '⚠️ Выше T макс', reason: 'Рабочая T (' + T_op + ' °C) > ' + a.maxT + ' °C.' };
        return { ...a, cls: 'b-ok', st: '✅ Подходит', reason: 'Сухой газовый режим исключает H₂S-SSC; контроль на пуск/останов.' };
      }
      const reasons = [];
      let fail = false, warn = false;
      if (a.id === 'cs' || a.id === 'p355nl') {
        if (isSour) { warn = true; reasons.push('p(H₂S) ≥ 0.3 кПа: сталь HIC/SSC (≤ 22 HRC, PWHT); p(CO₂) = ' + fmt(pCO2_MPa * 1000, 1) + ' кПа.'); }
        else { reasons.push('p(H₂S) < 0.3 кПа; контролировать CO₂-коррозию.'); }
        if (ph < a.minPh) { fail = true; reasons.push('Низкий pH (' + ph + ' < ' + a.minPh + ').'); }
      } else {
        if (pH2S_MPa > a.maxH2S_wet) { fail = true; reasons.push('p(H₂S) ' + fmt(pH2S_MPa, 4) + ' > ' + a.maxH2S_wet + ' МПа (' + fmt(a.maxH2S_wet * 1000, 0) + ' кПа).'); }
        if (cl > a.maxCl) { fail = true; reasons.push('Cl⁻ ' + cl + ' > ' + a.maxCl + ' ppm.'); }
        if (ph < a.minPh) { fail = true; reasons.push('pH ' + ph + ' < ' + a.minPh + '.'); }
        if (T_op > a.maxT) { fail = true; reasons.push('T ' + T_op + ' > ' + a.maxT + ' °C.'); }
      }
      if (fail) return { ...a, cls: 'b-no', st: '❌ Не рек.', reason: reasons.join(' ') };
      if (warn) return { ...a, cls: 'b-warn', st: '⚠️ Огранич.', reason: reasons.join(' ') };
      return { ...a, cls: 'b-ok', st: '✅ Подходит', reason: 'В пределах ' + a.naceRef + ' (Cl⁻ ≤ ' + a.maxCl + ' ppm, pH ≥ ' + a.minPh + ', T ≤ ' + a.maxT + ' °C).' };
    });
    const okNames = evaluated.filter(x => x.cls === 'b-ok').map(x => x.name + ' (' + x.gost + ' — ' + x.naceRef + ')');
    const recText = okNames.length ? okNames.join(';\n     ') : 'Требуются никелевые сплавы класса Hastelloy C-276 (ISO 15156-3, Табл. A.14) или осушка газа.';

    const tqLines = [
      'ОБОСНОВАНИЕ ВЫБОРА МАТЕРИАЛОВ ПО NACE MR0175 / ISO 15156',
      '1. Параметры среды:',
      '   - Давление: ' + fmt(P_MPa, 3) + ' МПа (абс.); T раб / T мин: ' + fmt(T_op, 1) + ' / ' + fmt(T_min, 1) + ' °C' + (tMinDef ? ' (T_мин = T_раб)' : ''),
      '   - Состав (мол.): H2S = ' + fmt(yH2S * 100, 3) + '%, H2O = ' + fmt(yH2O * 100, 3) + '%, CO2 = ' + fmt(yCO2 * 100, 2) + '%',
      '   - Парц. давления: p(H2S) = ' + fmt(pH2S_kPa, 3) + ' кПа (' + fmt(pH2S_psi, 3) + ' psia); p(CO2) = ' + fmt(pCO2_MPa * 1000, 2) + ' кПа',
      '   - Точка росы воды: ' + (yH2O > 0 ? fmt(T_dew, 1) + ' °C (запас до T_мин: ' + fmt(marginMin, 1) + ' °C)' : 'влаги нет'),
      '   - Водная фаза: Cl- = ' + cl + ' ppm, pH = ' + ph + (phDef ? ' (по умолчанию)' : ''),
      '2. Заключение по ISO 15156-2 (п. 6, Рис. 1): ' + vTitle,
      '3. Рекомендуемые материалы и ссылки на стандарт:',
      '   - ' + recText,
      '4. Обязательные требования стандарта:',
      '   - Углеродистые стали (ISO 15156-2, Прил. A.2 и B): твёрдость <= 22 HRC (248 HV10), Ni < 1%, PWHT, испытание листового проката на HIC по NACE TM0284.',
      '   - Аустенитные стали (ISO 15156-3, Табл. A.2): состояние закалки на твёрдый раствор, твёрдость <= 22 HRC.',
      '   - Эксплуатация: продувка сухим N2 при пуске и останове для исключения конденсации кислой влаги.'
    ].join('\n');

    const rowsHtml = evaluated.map(a =>
      '<tr><td><b>' + a.name + '</b><div><span class="nace-tag">' + a.naceRef + '</span></div>' +
      '<div style="font-size:11.5px;color:#475569;margin-top:4px;">' + a.reason + '</div>' +
      '<div style="font-size:11px;color:#64748b;font-style:italic;margin-top:2px;">' + a.note + '</div></td>' +
      '<td class="mono-code">' + a.astm + '</td><td class="mono-code">' + a.en + '</td><td class="mono-code"><b>' + a.gost + '</b></td>' +
      '<td style="text-align:center;font-weight:600;">' + a.pren + '</td><td><span class="' + a.cls + '">' + a.st + '</span></td></tr>'
    ).join('');
    document.getElementById('h2s-results-area').innerHTML =
      '<div class="pipe-hero">' +
        '<div class="pipe-top"><span>Поток газа (' + fmt(yH2S * 100, 2) + '% мол. H₂S | p(CO₂) = ' + fmt(pCO2_MPa * 1000, 1) + ' кПа)</span><span style="color:' + waveColor + ';font-weight:700;">' + phaseBadge + '</span></div>' +
        '<div class="pipe-dots"></div>' +
        '<div class="pipe-mid"><div><div class="pipe-stat-main">p(H₂S): ' + fmt(pH2S_kPa, 2) + ' кПа (' + fmt(pH2S_psi, 2) + ' psia)</div><div class="pipe-stat-sub">Порог NACE MR0175-2: 0.30 кПа (0.05 psia)</div></div>' +
        '<div style="text-align:right;"><div class="pipe-stat-main">Точка росы: ' + (yH2O > 0 ? fmt(T_dew, 1) + ' °C' : 'Нет H₂O') + '</div><div class="pipe-stat-sub">Запас до T мин: ' + (yH2O > 0 ? fmt(marginMin, 1) + ' °C' : '—') + '</div></div></div>' +
        '<svg class="pipe-svg" viewBox="0 0 800 50" preserveAspectRatio="none"><g class="wave-anim">' +
        '<path d="M0,25 Q100,5 200,25 T400,25 T600,25 T800,25 T1000,25 T1200,25 T1400,25 T1600,25" fill="none" stroke="' + waveColor + '" stroke-width="2.5" opacity="0.85"/>' +
        '<path d="M0,33 Q100,48 200,33 T400,33 T600,33 T800,33 T1000,33 T1200,33 T1400,33 T1600,33" fill="none" stroke="' + waveColor + '" stroke-width="1.3" opacity="0.35"/>' +
        '</g></svg><div class="pipe-dots"></div>' +
      '</div>' +
      '<div class="verdict-bar ' + vClass + '"><div><div style="font-size:11px;font-weight:700;text-transform:uppercase;opacity:0.8;">Вердикт NACE MR0175 / ISO 15156</div><div style="font-size:14px;font-weight:700;margin-top:2px;">' + vTitle + '</div></div>' +
      '<div style="text-align:right;"><div style="font-size:11px;font-weight:700;text-transform:uppercase;opacity:0.8;">Запас по точке росы</div><div style="font-size:16px;font-weight:700;margin-top:2px;">' + (yH2O > 0 ? fmt(marginMin, 1) + ' °C' : 'Сухо') + '</div></div></div>' +
      '<div class="h2s-sec">Матрица подбора и ссылки на разделы NACE MR0175 / ISO 15156</div>' +
      '<div style="overflow-x:auto;"><table class="h2s-tbl"><thead><tr><th>Класс материала, пункт NACE и обоснование</th><th>ASTM / UNS</th><th>EN</th><th>ГОСТ</th><th>PREN</th><th>Статус</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
      '<div class="h2s-sec" style="margin-top:20px;">Готовый текст для технического запроса (TQ)</div>' +
      '<textarea class="tq-box" id="h2s-tq-box" readonly>' + tqLines + '</textarea>' +
      '<div class="tq-btns"><button type="button" class="btn btn-primary" id="btn-h2s-copy">📋 Копировать текст TQ</button><button type="button" class="btn btn-secondary" id="btn-h2s-print" style="background:#f1f5f9;">🖨️ Печать отчёта</button></div>' +
      '<details style="margin-top:18px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;">' +
        '<summary style="font-weight:700;font-size:13px;color:var(--primary);cursor:pointer;">📚 Справочник по пунктам NACE MR0175 / ISO 15156 (почему дуплекс строже 316L)</summary>' +
        '<ul style="font-size:12.5px;color:#334155;line-height:1.55;margin-top:8px;padding-left:18px;">' +
          '<li><b>Углеродистые стали P265GH / P355NL2 (ISO 15156-2, п. 7–8, Прил. A.2 и B):</b> допускаются в кислой среде только при твёрдости <b>≤ 22 HRC</b>, содержании Ni < 1%, проведении PWHT и контроле листового проката на расслоение (HIC) по <b>NACE TM0284</b>.</li>' +
          '<li><b>Аустенитные стали AISI 316L / 316Ti (ISO 15156-3, Прил. A, Табл. A.2):</b> 100% аустенитная (ГЦК) решётка стойка к SSC до <b>p(H₂S) ≤ 100 кПа (15 psi)</b> при T ≤ 60 °C и ≤ 22 HRC, но уязвима к хлоридному питтингу при Cl⁻ > 50–100 ppm.</li>' +
          '<li><b>Дуплексные стали 2205 и 2507 (ISO 15156-3, Прил. A, Табл. A.24 и A.25):</b> содержат ~50% феррита (ОЦК), который активно поглощает атомарный водород. Поэтому стандарт жёстко ограничивает <b>p(H₂S) ≤ 10–20 кПа (1.5–3.0 psi)</b> независимо от высокого PREN.</li>' +
          '<li><b>Супераустенитные и никелевые сплавы 904L / 254 SMO / Alloy 825 / C-276 (ISO 15156-3, Табл. A.8, A.13, A.14):</b> сочетают аустенитную матрицу с высоким легированием Mo/Ni и применяются при одновременном высоком p(H₂S) и высоком содержании хлоридов Cl⁻.</li>' +
        '</ul>' +
      '</details>';

    document.getElementById('btn-h2s-copy').addEventListener('click', async () => {
      const box = document.getElementById('h2s-tq-box');
      try {
        await navigator.clipboard.writeText(box.value);
        const btn = document.getElementById('btn-h2s-copy');
        const old = btn.textContent;
        btn.textContent = '✅ Скопировано!';
        setTimeout(() => { btn.textContent = old; }, 2000);
      } catch { box.select(); document.execCommand('copy'); }
    });
    document.getElementById('btn-h2s-print').addEventListener('click', () => window.print());
  }
  runH2SCalc();
}
