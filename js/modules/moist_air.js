import { fmt, parseNum } from '../utils.js';

const PRESS_UNITS = {
  'kPa': { name: 'кПа', factor: 1 },
  'bar': { name: 'бар', factor: 100 },
  'MPa': { name: 'МПа', factor: 1000 },
  'atm': { name: 'атм', factor: 101.325 },
  'kgf': { name: 'кгс/см²', factor: 98.0665 },
  'mmHg': { name: 'мм рт.ст.', factor: 0.133322 }
};

const RHO_NORMAL_DRY = 1.293;
const CP_WATER = 4.187;
const CP_DRY_AIR = 1.006;
const CP_VAPOR = 1.86;
const R0_VAPOR = 2501;

export function renderMoistAir(root) {
  root.innerHTML = `
    <style>
      .ma-grid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 20px; align-items: start; }
      .ma-grid.zoomed { grid-template-columns: 1fr; }
      @media (max-width: 1024px) { .ma-grid { grid-template-columns: 1fr; } }
      .ma-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 18px; box-shadow: 0 2px 8px rgba(15,23,42,0.04); }
      .ma-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; }
      .ma-header h3 { margin: 0; color: var(--primary, #0f172a); font-size: 18px; }
      .ma-presets { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
      .ma-preset-btn, .ma-tool-btn { background: #f8fafc; border: 1px solid #cbd5e1; color: #334155; font-size: 12px; padding: 5px 10px; border-radius: 6px; cursor: pointer; font-weight: 500; }
      .ma-preset-btn:hover, .ma-tool-btn:hover { background: #eff6ff; border-color: #3b82f6; color: #1d4ed8; }
      .ma-tool-btn.active { background: #0284c7; border-color: #0284c7; color: #fff; }
      .ma-section-title { margin: 14px 0 8px; font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #0284c7; }
      .input-with-unit { display: grid; grid-template-columns: 1fr 84px; gap: 6px; align-items: stretch; }
      .input-with-unit input { width: 100%; min-width: 0; }
      .input-with-unit select { width: 100%; padding: 0 4px; font-size: 13px; }
      .ma-check-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #334155; margin: 10px 0; cursor: pointer; }
      .ma-check-row input { width: auto; margin: 0; cursor: pointer; }
      .result-table { width: 100%; border-collapse: collapse; font-size: 13.5px; margin-top: 8px; }
      .result-table td { padding: 6px 4px; border-bottom: 1px dashed #e2e8f0; }
      .result-table td:last-child { text-align: right; font-weight: 600; font-family: monospace; }
      .ma-kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 10px; margin: 12px 0; }
      .ma-kpi { background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%); border: 1px solid #bfdbfe; border-radius: 8px; padding: 10px 12px; }
      .ma-kpi.accent-green { background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-color: #86efac; }
      .ma-kpi.accent-amber { background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-color: #fcd34d; }
      .ma-kpi-label { font-size: 11px; color: #475569; font-weight: 600; text-transform: uppercase; }
      .ma-kpi-val { font-size: 17px; font-weight: 800; color: #0f172a; margin-top: 3px; font-family: monospace; }
      .info-box { padding: 10px 12px; font-size: 13px; margin-bottom: 12px; border-radius: 6px; line-height: 1.45; border-left: 4px solid; }
      .info-box.ok { background: #f0fdf4; border-color: #22c55e; color: #166534; }
      .info-box.warn { background: #fef2f2; border-color: #ef4444; color: #991b1b; }
      .info-box.info { background: #eff6ff; border-color: #3b82f6; color: #1e40af; }
      .diagram-wrap { position: relative; width: 100%; user-select: none; }
      .diagram-tooltip { position: absolute; pointer-events: none; background: rgba(15, 23, 42, 0.94); color: #f8fafc; padding: 9px 11px; border-radius: 7px; font-size: 12px; line-height: 1.5; box-shadow: 0 6px 16px rgba(0,0,0,0.25); z-index: 20; display: none; white-space: nowrap; }
      .diagram-legend { font-size: 11.5px; color: #475569; margin-top: 10px; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
      .legend-item { display: inline-flex; align-items: center; gap: 5px; }
      .legend-swatch { width: 14px; height: 3px; border-radius: 2px; display: inline-block; }
      .ma-guide { margin-top: 22px; background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; }
      .ma-guide summary { padding: 14px 18px; background: #f8fafc; font-weight: 700; font-size: 15px; color: #0f172a; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
      .ma-guide-body { padding: 18px 22px; font-size: 14px; line-height: 1.6; color: #334155; }
      .ma-guide-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin: 14px 0; }
      .ma-guide-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; }
      .ma-guide-box h4 { margin: 0 0 8px; color: #0284c7; font-size: 14.5px; }
      .ma-formula { background: #0f172a; color: #e2e8f0; padding: 8px 12px; border-radius: 6px; font-family: monospace; font-size: 12.5px; margin: 8px 0; overflow-x: auto; }
    </style>

    <div class="ma-grid" id="ma-main-grid">
      <div class="ma-card">
        <div class="ma-header"><h3>Влажный воздух — Солвер</h3></div>
        <div class="ma-presets">
          <button type="button" class="ma-preset-btn" data-preset="condense">Охлаждение + конденсат</button>
          <button type="button" class="ma-preset-btn" data-preset="water_bal">Обратный расчёт по воде</button>
          <button type="button" class="ma-preset-btn" data-preset="adiabatic">Адиабатич. охлаждение</button>
          <button type="button" class="ma-preset-btn" data-preset="mixing">Смешение потоков</button>
        </div>

        <div class="ma-section-title">Режим расчёта (Задача)</div>
        <div class="field" style="margin-bottom: 12px;">
          <select id="ma-mode" style="font-weight: 600;">
            <option value="props">1. Параметры состояния воздуха (Точка 1)</option>
            <option value="cooling">2. Охлаждение / Нагрев (заданы T1, φ1 → T2)</option>
            <option value="water_balance">3. Обратный расчёт по воде (найти φ1 и конденсат)</option>
            <option value="adiabatic_temp">4а. Адиабатическое увлажнение / охлаждение (задана T2)</option>
            <option value="adiabatic_phi">4б. Адиабатическое увлажнение / охлаждение (задана φ2)</option>
            <option value="mixing">5. Смешение двух потоков воздуха (Поток 1 + Поток 2)</option>
          </select>
        </div>

        <div class="form-row">
          <div class="field">
            <label>Абсолютное давление P</label>
            <div class="input-with-unit">
              <input type="number" id="ma-P" step="any" value="101.325">
              <select id="ma-P-unit">
                ${Object.entries(PRESS_UNITS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="field">
            <label>База расхода воздуха</label>
            <select id="ma-G-base">
              <option value="dry">Сухой воздух</option>
              <option value="moist">Влажный воздух (смесь)</option>
            </select>
          </div>
        </div>
        <div class="ma-section-title" id="ma-s1-title">Воздух на входе (Точка 1)</div>
        <div class="form-row">
          <div class="field">
            <label>Расход воздуха G₁</label>
            <div class="input-with-unit">
              <input type="number" id="ma-G" step="any" value="5000">
              <select id="ma-G-unit">
                <option value="nm3h">нм³/ч</option>
                <option value="nm3s">нм³/с</option>
                <option value="m3h">м³/ч (раб.)</option>
                <option value="m3s">м³/с (раб.)</option>
                <option value="kgh">кг/ч</option>
                <option value="kgs">кг/с</option>
              </select>
            </div>
          </div>
          <div class="field"><label>Температура T₁, °C</label><input type="number" id="ma-T1" step="any" value="45"></div>
          <div class="field" id="ma-phi1-wrap"><label>Отн. влажность φ₁, %</label><input type="number" id="ma-phi1" step="any" value="60" min="0" max="100"></div>
        </div>

        <div id="ma-process-block" style="display: none;">
          <div class="ma-section-title" id="ma-s2-title">Параметры на выходе (Точка 2)</div>
          <div class="form-row">
            <div class="field" id="ma-target-temp" style="display: none;"><label id="ma-T2-label">Температура на выходе T₂, °C</label><input type="number" id="ma-T2" step="any" value="20"></div>
            <div class="field" id="ma-target-phi" style="display: none;"><label>Отн. влажность на выходе φ₂, %</label><input type="number" id="ma-phi2" step="any" value="90" min="0" max="100"></div>
            <div class="field" id="ma-target-g2" style="display: none;">
              <label>Расход воздуха G₂</label>
              <div class="input-with-unit">
                <input type="number" id="ma-G2" step="any" value="2000">
                <select id="ma-G2-unit"><option value="nm3h">нм³/ч</option><option value="m3h">м³/ч (раб.)</option><option value="kgh">кг/ч</option><option value="kgs">кг/с</option></select>
              </div>
            </div>
          </div>
        </div>

        <div id="ma-water-block" style="display: none;">
          <div class="ma-section-title">Параметры охлаждающей воды</div>
          <div class="form-row">
            <div class="field">
              <label>Расход воды G_в</label>
              <div class="input-with-unit">
                <input type="number" id="ma-Gw" step="any" value="10">
                <select id="ma-Gw-unit"><option value="m3h">м³/ч</option><option value="kgh">кг/ч</option><option value="kgs">кг/с</option></select>
              </div>
            </div>
            <div class="field"><label>T воды вход, °C</label><input type="number" id="ma-Tw1" step="any" value="15"></div>
            <div class="field"><label>T воды выход, °C</label><input type="number" id="ma-Tw2" step="any" value="28"></div>
          </div>
        </div>

        <label class="ma-check-row" id="ma-cond-enth-wrap">
          <input type="checkbox" id="ma-include-cond-enth" checked>
          <span>Учитывать теплоту уходящего конденсата (G<sub>конд</sub> · c<sub>p,в</sub> · t<sub>2</sub>)</span>
        </label>

        <button type="button" class="btn btn-primary" id="btn-calc-ma" style="width: 100%; margin-top: 6px;">Рассчитать</button>
        <div id="ma-result" style="margin-top: 18px;"></div>
      </div>

      <div class="ma-card">
        <div class="ma-header">
          <h3 id="ma-diag-title">I-d диаграмма Молье (ГОСТ, 135°)</h3>
          <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
            <span style="font-size: 12px; color: #64748b; margin-right: 4px;" id="ma-diag-press-badge">P = 101.33 кПа</span>
            <button type="button" class="ma-tool-btn active" id="btn-coord-skew">Косоугольная (135°)</button>
            <button type="button" class="ma-tool-btn" id="btn-coord-rect">Прямоугольная</button>
            <button type="button" class="ma-tool-btn" id="btn-diag-zoom">🔍 Увеличить</button>
          </div>
        </div>
        <div class="diagram-wrap" id="ma-diagram-wrap">
          <div id="ma-diagram" style="text-align: center;"></div>
          <div class="diagram-tooltip" id="ma-tooltip"></div>
        </div>
        <div class="diagram-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:#0284c7; height:3px;"></span> φ = 100%</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#94a3b8;"></span> Линии φ, %</span>
          <span class="legend-item"><span class="legend-swatch" style="border-top: 2px dashed #f59e0b;"></span> Изотермы t, °C</span>
          <span class="legend-item"><span class="legend-swatch" style="border-top: 1.5px dotted #10b981;"></span> Изоэнтальпы I</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#ef4444; height:3px;"></span> Процесс</span>
        </div>
      </div>
    </div>
    <details class="ma-guide" open>
      <summary>
        <span>📘 Шпаргалка инженера: Влажный воздух и I-d диаграмма «на пальцах»</span>
        <span style="font-size: 12px; color: #64748b; font-weight: 500;">Свернуть / развернуть</span>
      </summary>
      <div class="ma-guide-body">
        <p style="margin-top:0;"><b>Главная идея:</b> Влажный воздух — смесь <b>сухого воздуха (с.в.)</b> и <b>водяного пара</b>. В теплообменниках сухой воздух не конденсируется, поэтому <b>влагосодержание d и энтальпия I всегда считаются на 1 кг сухого воздуха</b> — так масса сухой части остаётся неизменной.</p>
        <div class="ma-guide-grid">
          <div class="ma-guide-box">
            <h4>1. Пять главных параметров</h4>
            <ul style="margin:0; padding-left: 18px;">
              <li><b>t (°C)</b> — температура по сухому термометру.</li>
              <li><b>d (г/кг с.в.)</b> — влагосодержание: сколько граммов пара в 1 кг с.в.</li>
              <li><b>φ (%)</b> — относительная влажность. При <b>φ = 100%</b> воздух насыщен.</li>
              <li><b>t<sub>росы</sub> (°C)</b> — температура, ниже которой начинается конденсация.</li>
              <li><b>I (кДж/кг с.в.)</b> — энтальпия: тепло сухого воздуха + скрытая теплота пара.</li>
            </ul>
          </div>
          <div class="ma-guide-box">
            <h4>2. Как читать процессы на I-d диаграмме</h4>
            <ul style="margin:0; padding-left: 18px;">
              <li><b>Нагрев:</b> строго вверх (<i>d = const</i>), влажность <b>φ падает</b>.</li>
              <li><b>Сухое охлаждение:</b> строго вниз до кривой φ = 100% (<i>d = const</i>).</li>
              <li><b>Охлаждение с конденсацией:</b> точка скользит <b>вниз по кривой φ = 100%</b>, лишняя влага (<i>d₁ − d₂</i>) выпадает в дренаж.</li>
              <li><b>Адиабатическое увлажнение:</b> вдоль наклонной линии <b>I = const</b> вправо-вниз.</li>
            </ul>
          </div>
          <div class="ma-guide-box">
            <h4>3. Зачем ось I наклонена под 135°?</h4>
            <p style="margin:0;">В диаграмме Молье (ГОСТ) оси перекошены на 135°, чтобы <b>изотермы (t = const) стали почти горизонтальными</b>, а рабочая зона ненасыщенного воздуха растянулась на весь лист.</p>
          </div>
        </div>
        <div class="ma-formula">
          P_нас(t) = 0.61078 · exp(17.27·t / (t + 237.3)) [кПа] | d = 621.98 · P_п / (P − P_п) [г/кг с.в.]<br>
          I = 1.006·t + (d/1000)·(2501 + 1.86·t) [кДж/кг с.в.] | Q = G_с.в. · [(I₁ − I₂) − ((d₁ − d₂)/1000)·4.187·t₂] [кВт]
        </div>
      </div>
    </details>
  `;

  const modeSel = document.getElementById('ma-mode');
  const phi1Wrap = document.getElementById('ma-phi1-wrap');
  const processBlock = document.getElementById('ma-process-block');
  const targetTemp = document.getElementById('ma-target-temp');
  const targetPhi = document.getElementById('ma-target-phi');
  const targetG2 = document.getElementById('ma-target-g2');
  const waterBlock = document.getElementById('ma-water-block');
  const condEnthWrap = document.getElementById('ma-cond-enth-wrap');
  const pInput = document.getElementById('ma-P');
  const pUnitSel = document.getElementById('ma-P-unit');

  let coordMode = 'skew';
  let isZoomed = false;
  let lastResult = null;

  function updateVisibility() {
    const m = modeSel.value;
    phi1Wrap.style.display = (m === 'water_balance') ? 'none' : 'block';
    processBlock.style.display = (m === 'props') ? 'none' : 'block';
    waterBlock.style.display = (m === 'water_balance') ? 'block' : 'none';
    condEnthWrap.style.display = (['cooling', 'water_balance'].includes(m)) ? 'flex' : 'none';
    targetTemp.style.display = (['cooling', 'water_balance', 'adiabatic_temp', 'mixing'].includes(m)) ? 'block' : 'none';
    targetPhi.style.display = (['adiabatic_phi', 'mixing'].includes(m)) ? 'block' : 'none';
    targetG2.style.display = (m === 'mixing') ? 'block' : 'none';
    document.getElementById('ma-s1-title').textContent = (m === 'mixing') ? 'Поток 1' : 'Воздух на входе (Точка 1)';
    document.getElementById('ma-s2-title').textContent = (m === 'mixing') ? 'Поток 2' : 'Параметры на выходе (Точка 2)';
    document.getElementById('ma-T2-label').textContent = (m === 'mixing') ? 'Температура T₂, °C' : 'Температура на выходе T₂, °C';
  }
  modeSel.addEventListener('change', () => { updateVisibility(); runCalc(); });
  document.getElementById('ma-include-cond-enth').addEventListener('change', runCalc);

  let lastPUnit = 'kPa';
  pUnitSel.addEventListener('change', () => {
    const val = parseNum(pInput.value);
    if (isFinite(val)) pInput.value = fmt((val * PRESS_UNITS[lastPUnit].factor) / PRESS_UNITS[pUnitSel.value].factor, 5);
    lastPUnit = pUnitSel.value;
    runCalc();
  });

  const btnSkew = document.getElementById('btn-coord-skew');
  const btnRect = document.getElementById('btn-coord-rect');
  btnSkew.addEventListener('click', () => {
    coordMode = 'skew'; btnSkew.classList.add('active'); btnRect.classList.remove('active');
    document.getElementById('ma-diag-title').textContent = 'I-d диаграмма Молье (ГОСТ, 135°)';
    if (lastResult) drawDiagram(lastResult, coordMode, isZoomed);
  });
  btnRect.addEventListener('click', () => {
    coordMode = 'rect'; btnRect.classList.add('active'); btnSkew.classList.remove('active');
    document.getElementById('ma-diag-title').textContent = 'h-d диаграмма (Прямоугольная)';
    if (lastResult) drawDiagram(lastResult, coordMode, isZoomed);
  });

  const btnZoom = document.getElementById('btn-diag-zoom');
  const mainGrid = document.getElementById('ma-main-grid');
  btnZoom.addEventListener('click', () => {
    isZoomed = !isZoomed; mainGrid.classList.toggle('zoomed', isZoomed); btnZoom.classList.toggle('active', isZoomed);
    btnZoom.textContent = isZoomed ? '🗗 Обычный размер' : '🔍 Увеличить';
    if (lastResult) drawDiagram(lastResult, coordMode, isZoomed);
  });

  document.querySelectorAll('.ma-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      pInput.value = '101.325'; pUnitSel.value = 'kPa'; lastPUnit = 'kPa';
      document.getElementById('ma-G-base').value = 'dry';
      if (p === 'condense') {
        modeSel.value = 'cooling'; document.getElementById('ma-G').value = '5000'; document.getElementById('ma-G-unit').value = 'nm3h';
        document.getElementById('ma-T1').value = '45'; document.getElementById('ma-phi1').value = '60'; document.getElementById('ma-T2').value = '18';
      } else if (p === 'water_bal') {
        modeSel.value = 'water_balance'; document.getElementById('ma-G').value = '6000'; document.getElementById('ma-G-unit').value = 'nm3h';
        document.getElementById('ma-T1').value = '50'; document.getElementById('ma-T2').value = '22';
        document.getElementById('ma-Gw').value = '8.5'; document.getElementById('ma-Gw-unit').value = 'm3h';
        document.getElementById('ma-Tw1').value = '15'; document.getElementById('ma-Tw2').value = '26';
      } else if (p === 'adiabatic') {
        modeSel.value = 'adiabatic_phi'; document.getElementById('ma-G').value = '10000'; document.getElementById('ma-G-unit').value = 'm3h';
        document.getElementById('ma-T1').value = '36'; document.getElementById('ma-phi1').value = '25'; document.getElementById('ma-phi2').value = '85';
      } else if (p === 'mixing') {
        modeSel.value = 'mixing'; document.getElementById('ma-G').value = '3000'; document.getElementById('ma-G-unit').value = 'nm3h';
        document.getElementById('ma-T1').value = '32'; document.getElementById('ma-phi1').value = '55';
        document.getElementById('ma-G2').value = '1500'; document.getElementById('ma-G2-unit').value = 'nm3h';
        document.getElementById('ma-T2').value = '5'; document.getElementById('ma-phi2').value = '80';
      }
      updateVisibility(); runCalc();
    });
  });

  function runCalc() {
    try {
      const res = calcMoistAir(); lastResult = res;
      document.getElementById('ma-diag-press-badge').textContent = `P = ${fmt(res.P, 2)} кПа`;
      document.getElementById('ma-result').innerHTML = renderResult(res);
      drawDiagram(res, coordMode, isZoomed);
    } catch (err) {
      document.getElementById('ma-result').innerHTML = `<div class="info-box warn">⚠️ ${err.message}</div>`;
    }
  }
  document.getElementById('btn-calc-ma').addEventListener('click', runCalc);
  updateVisibility(); runCalc();
}

function pSat(T) {
  if (T < 0) return 0.61078 * Math.exp((21.875 * T) / (T + 265.5));
  if (T <= 60) return 0.61078 * Math.exp((17.27 * T) / (T + 237.3));
  return Math.pow(10, 7.19621 - 1730.63 / (233.426 + T));
}
function dFromPv(pv, P) { return pv >= P * 0.999 ? 9999 : 621.98 * (pv / (P - pv)); }
function pvFromD(d, P) { return (d * P) / (621.98 + d); }
function enthalpy(T, d) { return CP_DRY_AIR * T + (d / 1000) * (R0_VAPOR + CP_VAPOR * T); }
function tempFromHD(h, d) { const x = d / 1000; return (h - x * R0_VAPOR) / (CP_DRY_AIR + x * CP_VAPOR); }

function getDewPoint(pv) {
  if (pv <= 0.0001) return -99;
  let lo = -60, hi = 150;
  for (let i = 0; i < 45; i++) { const mid = 0.5 * (lo + hi); if (pSat(mid) < pv) lo = mid; else hi = mid; }
  return 0.5 * (lo + hi);
}
function getWetBulb(T, hTarget, P) {
  let lo = -50, hi = T;
  for (let i = 0; i < 45; i++) {
    const mid = 0.5 * (lo + hi);
    if (enthalpy(mid, dFromPv(pSat(mid), P)) < hTarget) lo = mid; else hi = mid;
  }
  return 0.5 * (lo + hi);
}
function getAirState(T, phi, P) {
  const p_sat = pSat(T), pv = Math.min((phi / 100) * p_sat, P * 0.999), p_da = Math.max(P - pv, 0.001);
  const d = dFromPv(pv, P), h = enthalpy(T, d), dewPoint = getDewPoint(pv), wetBulb = getWetBulb(T, h, P);
  const T_K = T + 273.15;
  const rho_moist = (p_da * 1000) / (287.05 * T_K) + (pv * 1000) / (461.5 * T_K);
  const rho_dry = (p_da * 1000) / (287.05 * T_K);
  return { T, phi, p_sat, pv, p_da, d, h, dewPoint, wetBulb, rho_moist, rho_dry };
}
function resolveDryAirMassFlow(G_val, G_unit, G_base, state) {
  if (G_unit === 'nm3h') {
    if (G_base === 'dry') return (G_val / 3600) * RHO_NORMAL_DRY;
    const y_v = state.pv / (state.p_da + state.pv);
    return ((G_val / 3600) * (RHO_NORMAL_DRY * (1 - y_v) + 0.804 * y_v)) / (1 + state.d / 1000);
  }
  if (G_unit === 'nm3s') return resolveDryAirMassFlow(G_val * 3600, 'nm3h', G_base, state);
  let m = G_unit === 'kgh' ? G_val / 3600 : G_unit === 'kgs' ? G_val : G_unit === 'm3h' ? (G_val / 3600) * (G_base === 'moist' ? state.rho_moist : state.rho_dry) : G_val * (G_base === 'moist' ? state.rho_moist : state.rho_dry);
  return G_base === 'moist' ? m / (1 + state.d / 1000) : m;
}
function calcMoistAir() {
  const P = parseNum(document.getElementById('ma-P').value) * PRESS_UNITS[document.getElementById('ma-P-unit').value].factor;
  const G_val = parseNum(document.getElementById('ma-G').value);
  const G_unit = document.getElementById('ma-G-unit').value;
  const G_base = document.getElementById('ma-G-base').value;
  const T1 = parseNum(document.getElementById('ma-T1').value);
  const mode = document.getElementById('ma-mode').value;
  const includeCondEnth = document.getElementById('ma-include-cond-enth').checked;

  if (!isFinite(P) || P <= 0 || !isFinite(G_val) || G_val <= 0 || !isFinite(T1)) throw new Error('Проверьте давление, расход и температуру T₁.');

  if (mode === 'water_balance') {
    const T2 = parseNum(document.getElementById('ma-T2').value);
    const Gw_val = parseNum(document.getElementById('ma-Gw').value);
    const Gw_unit = document.getElementById('ma-Gw-unit').value;
    const Tw1 = parseNum(document.getElementById('ma-Tw1').value);
    const Tw2 = parseNum(document.getElementById('ma-Tw2').value);
    if (!isFinite(T2) || T2 >= T1 || !isFinite(Gw_val) || Gw_val <= 0 || Tw2 <= Tw1) throw new Error('Проверьте T₂ < T₁ и нагрев воды Tw2 > Tw1.');

    const Gw_kgs = Gw_unit === 'm3h' ? (Gw_val * 998) / 3600 : Gw_unit === 'kgh' ? Gw_val / 3600 : Gw_val;
    const Q_kW = Gw_kgs * CP_WATER * (Tw2 - Tw1);
    const state2 = getAirState(T2, 100, P);
    let G_s = (G_unit === 'nm3h') ? (G_val / 3600) * RHO_NORMAL_DRY : resolveDryAirMassFlow(G_val, G_unit, G_base, state2);
    let state1 = null, phi1_raw = 0;
    const hCondSpec = includeCondEnth ? (CP_WATER * T2) : 0;

    for (let iter = 0; iter < 10; iter++) {
      const d1 = ((Q_kW / G_s) + state2.h - CP_DRY_AIR * T1 - (state2.d / 1000) * hCondSpec) / ((R0_VAPOR + CP_VAPOR * T1 - hCondSpec) / 1000);
      const h1 = enthalpy(T1, d1);
      phi1_raw = (pvFromD(Math.max(d1, 0), P) / pSat(T1)) * 100;
      state1 = getAirState(T1, Math.max(0, Math.min(phi1_raw, 100)), P);
      state1.d = d1; state1.h = h1; state1.phi = phi1_raw;
      G_s = resolveDryAirMassFlow(G_val, G_unit, G_base, state1);
    }
    const G_cond = Math.max(0, G_s * (state1.d - state2.d) / 1000);
    return { P, G_s, state1, state2, Q_kW, Q_cond_kW: G_cond * hCondSpec, G_cond, G_water: 0, mode, phi1_raw, includeCondEnth };
  }

  const phi1 = parseNum(document.getElementById('ma-phi1').value);
  if (!isFinite(phi1) || phi1 < 0 || phi1 > 100) throw new Error('Влажность φ₁ должна быть от 0 до 100%.');
  const state1 = getAirState(T1, phi1, P);
  const G_s = resolveDryAirMassFlow(G_val, G_unit, G_base, state1);
  let state2 = null, stateMix = null, G_s2 = 0, Q_kW = 0, Q_cond_kW = 0, G_cond = 0, G_water = 0;

  if (mode === 'cooling') {
    const T2 = parseNum(document.getElementById('ma-T2').value);
    if (!isFinite(T2)) throw new Error('Укажите температуру T₂.');
    if (T2 < state1.dewPoint) {
      state2 = getAirState(T2, 100, P);
      G_cond = G_s * (state1.d - state2.d) / 1000;
      Q_cond_kW = includeCondEnth ? (G_cond * CP_WATER * T2) : 0;
    } else {
      state2 = getAirState(T2, (state1.pv / pSat(T2)) * 100, P);
    }
    Q_kW = G_s * (state1.h - state2.h) - Q_cond_kW;
  } else if (mode === 'adiabatic_temp') {
    const T2 = parseNum(document.getElementById('ma-T2').value);
    if (!isFinite(T2) || T2 >= T1 || T2 < state1.wetBulb) throw new Error(`T₂ должна быть между ${fmt(state1.wetBulb,1)}°C и ${fmt(T1,1)}°C.`);
    const d2 = ((state1.h - CP_DRY_AIR * T2) / (R0_VAPOR + CP_VAPOR * T2)) * 1000;
    state2 = getAirState(T2, (pvFromD(d2, P) / pSat(T2)) * 100, P);
    G_water = G_s * (state2.d - state1.d) / 1000;
  } else if (mode === 'adiabatic_phi') {
    const phi2 = parseNum(document.getElementById('ma-phi2').value);
    if (!isFinite(phi2) || phi2 <= state1.phi || phi2 > 100) throw new Error('φ₂ должна быть больше φ₁ и ≤ 100%.');
    let lo = -50, hi = T1, T2 = T1;
    for (let i = 0; i < 50; i++) {
      T2 = 0.5 * (lo + hi);
      if (enthalpy(T2, dFromPv((phi2 / 100) * pSat(T2), P)) > state1.h) hi = T2; else lo = T2;
    }
    state2 = getAirState(T2, phi2, P);
    G_water = G_s * (state2.d - state1.d) / 1000;
  } else if (mode === 'mixing') {
    const G2_val = parseNum(document.getElementById('ma-G2').value);
    const T2 = parseNum(document.getElementById('ma-T2').value);
    const phi2 = parseNum(document.getElementById('ma-phi2').value);
    if (!isFinite(G2_val) || G2_val <= 0 || !isFinite(T2) || phi2 < 0 || phi2 > 100) throw new Error('Проверьте Поток 2.');
    state2 = getAirState(T2, phi2, P);
    G_s2 = resolveDryAirMassFlow(G2_val, document.getElementById('ma-G2-unit').value, G_base, state2);
    const d_mix = (G_s * state1.d + G_s2 * state2.d) / (G_s + G_s2);
    const h_mix = (G_s * state1.h + G_s2 * state2.h) / (G_s + G_s2);
    const T_mix = tempFromHD(h_mix, d_mix);
    stateMix = getAirState(T_mix, Math.min((pvFromD(d_mix, P) / pSat(T_mix)) * 100, 100), P);
    stateMix.d = d_mix; stateMix.h = h_mix;
  }
  return { P, G_s, G_s2, state1, state2, stateMix, Q_kW, Q_cond_kW, G_cond, G_water, mode, includeCondEnth };
}
function renderResult(r) {
  const s1 = r.state1;
  let kpiHtml = '', alertHtml = '';

  if (r.mode === 'cooling') {
    alertHtml = r.G_cond > 0
      ? `<div class="info-box warn">⚠️ <b>Идёт конденсация:</b> T₂ (${fmt(r.state2.T, 1)} °C) ниже точки росы (${fmt(s1.dewPoint, 1)} °C). На выходе φ₂ = 100%.</div>`
      : r.state2.T < s1.T
        ? `<div class="info-box ok">✅ <b>Сухое охлаждение:</b> T₂ выше точки росы (${fmt(s1.dewPoint, 1)} °C). Конденсат не выпадает.</div>`
        : `<div class="info-box info">🔥 <b>Нагрев воздуха:</b> d = const (${fmt(s1.d, 2)} г/кг), влажность снижается.</div>`;
    kpiHtml = `<div class="ma-kpi-grid">
      <div class="ma-kpi"><div class="ma-kpi-label">Тепловая нагрузка Q</div><div class="ma-kpi-val">${fmt(Math.abs(r.Q_kW), 2)} кВт</div></div>
      <div class="ma-kpi accent-amber"><div class="ma-kpi-label">Конденсат</div><div class="ma-kpi-val">${fmt(r.G_cond * 3600, 2)} кг/ч</div></div>
      ${r.includeCondEnth && r.G_cond > 0 ? `<div class="ma-kpi"><div class="ma-kpi-label">Унесено конденсатом</div><div class="ma-kpi-val">${fmt(r.Q_cond_kW, 2)} кВт</div></div>` : ''}
    </div>`;
  } else if (r.mode === 'water_balance') {
    alertHtml = r.phi1_raw > 100.1
      ? `<div class="info-box warn">❌ <b>Невозможно (φ₁ = ${fmt(r.phi1_raw, 1)}% > 100%):</b> Мощность по воде слишком велика для данного расхода воздуха.</div>`
      : r.state1.d <= r.state2.d
        ? `<div class="info-box info">ℹ️ <b>Без конденсации:</b> d₁ (${fmt(r.state1.d, 2)} г/кг) ≤ d₂ насыщения (${fmt(r.state2.d, 2)} г/кг).</div>`
        : `<div class="info-box ok">✅ <b>Баланс сошёлся:</b> Начальная влажность воздуха <b>${fmt(r.phi1_raw, 1)}%</b>.</div>`;
    kpiHtml = `<div class="ma-kpi-grid">
      <div class="ma-kpi"><div class="ma-kpi-label">Расчётная φ₁</div><div class="ma-kpi-val">${fmt(r.phi1_raw, 1)} %</div></div>
      <div class="ma-kpi accent-amber"><div class="ma-kpi-label">Конденсат</div><div class="ma-kpi-val">${fmt(r.G_cond * 3600, 2)} кг/ч</div></div>
      <div class="ma-kpi accent-green"><div class="ma-kpi-label">Мощность по воде</div><div class="ma-kpi-val">${fmt(r.Q_kW, 2)} кВт</div></div>
    </div>`;
  } else if (r.mode === 'adiabatic_temp' || r.mode === 'adiabatic_phi') {
    alertHtml = `<div class="info-box ok">💧 <b>Адиабатическое увлажнение (I = const):</b> Охлаждение до ${fmt(r.state2.T, 1)} °C.</div>`;
    kpiHtml = `<div class="ma-kpi-grid">
      <div class="ma-kpi accent-green"><div class="ma-kpi-label">Добавлено воды</div><div class="ma-kpi-val">${fmt(r.G_water * 3600, 2)} кг/ч</div></div>
      <div class="ma-kpi"><div class="ma-kpi-label">Температура T₂</div><div class="ma-kpi-val">${fmt(r.state2.T, 1)} °C</div></div>
    </div>`;
  } else if (r.mode === 'mixing' && r.stateMix) {
    const sm = r.stateMix;
    alertHtml = `<div class="info-box info">🔀 <b>Смесь (${fmt((r.G_s + r.G_s2) * 3600, 0)} кг/ч с.в.):</b> T_см = ${fmt(sm.T, 1)} °C, φ_см = ${fmt(sm.phi, 1)}%.</div>`;
    kpiHtml = `<div class="ma-kpi-grid">
      <div class="ma-kpi"><div class="ma-kpi-label">T смеси</div><div class="ma-kpi-val">${fmt(sm.T, 1)} °C</div></div>
      <div class="ma-kpi accent-green"><div class="ma-kpi-label">Влажность φ смеси</div><div class="ma-kpi-val">${fmt(sm.phi, 1)} %</div></div>
      <div class="ma-kpi"><div class="ma-kpi-label">Влагосод. d смеси</div><div class="ma-kpi-val">${fmt(sm.d, 2)} г/кг</div></div>
    </div>`;
  }

  let html = `${alertHtml}${kpiHtml}<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-top:10px;">
    <div style="font-weight:700; font-size:14px; color:#1e293b; margin-bottom:4px;">Точка 1 — ${fmt(r.G_s * 3600, 1)} кг/ч с.в.</div>
    <table class="result-table">
      <tr><td>T₁ / Мокрый терм. T_м1</td><td>${fmt(s1.T, 1)} °C / ${fmt(s1.wetBulb, 1)} °C</td></tr>
      <tr><td>Влажность φ₁ / Влагосод. d₁</td><td>${fmt(s1.phi, 1)} % / ${fmt(s1.d, 2)} г/кг</td></tr>
      <tr><td>Энтальпия I₁ / Точка росы T_р1</td><td>${fmt(s1.h, 2)} кДж/кг / <span style="color:#dc2626">${fmt(s1.dewPoint, 1)} °C</span></td></tr>
      <tr><td>Плотность смеси / с.в.</td><td>${fmt(s1.rho_moist, 3)} / ${fmt(s1.rho_dry, 3)} кг/м³</td></tr>
    </table></div>`;

  if (r.state2) {
    const s2 = r.state2;
    html += `<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-top:10px;">
      <div style="font-weight:700; font-size:14px; color:#1e293b; margin-bottom:4px;">${r.mode === 'mixing' ? 'Поток 2' : 'Точка 2 (Выход)'}</div>
      <table class="result-table">
        <tr><td>T₂ / Мокрый терм. T_м2</td><td>${fmt(s2.T, 1)} °C / ${fmt(s2.wetBulb, 1)} °C</td></tr>
        <tr><td>Влажность φ₂ / Влагосод. d₂</td><td>${fmt(s2.phi, 1)} % / ${fmt(s2.d, 2)} г/кг</td></tr>
        <tr><td>Энтальпия I₂ / Точка росы T_р2</td><td>${fmt(s2.h, 2)} кДж/кг / <span style="color:#dc2626">${fmt(s2.dewPoint, 1)} °C</span></td></tr>
      </table></div>`;
  }
  return html;
}

function drawDiagram(r, coordMode = 'skew', isZoomed = false) {
  const W = isZoomed ? 860 : 620, H = isZoomed ? 560 : 470;
  const padL = 56, padR = 40, padT = 26, padB = 48, plotW = W - padL - padR, plotH = H - padT - padB;
  const pts = [r.state1, ...(r.state2 ? [r.state2] : []), ...(r.stateMix ? [r.stateMix] : [])];
  const maxD = Math.ceil((Math.max(...pts.map(p => Math.max(0, p.d)), 22) * 1.25) / 5) * 5;
  const skewK = (coordMode === 'skew') ? 2.501 : 0;
  const yVal = (h, d) => h - skewK * d;
  const hFromYVal = (yv, d) => yv + skewK * d;
  const maxTPlot = Math.min(115, Math.max(50, Math.ceil((Math.max(...pts.map(p => p.T), 45) * 1.25) / 10) * 10));
  const maxY = Math.ceil(Math.max(...pts.map(p => yVal(p.h, Math.max(0, p.d))), maxTPlot * 1.05, 55) / 10) * 10;
  const minY = Math.floor(Math.min(...pts.map(p => yVal(p.h, Math.max(0, p.d))), -5) / 10) * 10;

  const mapX = d => padL + (d / maxD) * plotW;
  const mapY = (h, d) => padT + plotH - ((yVal(h, d) - minY) / (maxY - minY)) * plotH;
  const invX = px => ((px - padL) / plotW) * maxD;
  const invH = (py, d) => hFromYVal(minY + ((padT + plotH - py) / plotH) * (maxY - minY), d);

  let gridSvg = '', enthSvg = '', phiSvg = '', isoSvg = '', procSvg = '', satPts = [];
  for (let i = 0; i <= 6; i++) {
    const d = (maxD / 6) * i, x = mapX(d);
    gridSvg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#f1f5f9" />`;
    gridSvg += `<text x="${x}" y="${padT + plotH + 17}" text-anchor="middle" font-size="11" fill="#64748b">${fmt(d, 1)}</text>`;
  }
  const hMinG = Math.floor(minY / 10) * 10, hMaxG = Math.ceil((maxY + skewK * maxD) / 10) * 10;
  for (let hV = hMinG; hV <= hMaxG; hV += (hMaxG - hMinG > 160 ? 20 : 10)) {
    const y1 = mapY(hV, 0), y2 = mapY(hV, maxD);
    enthSvg += `<line x1="${mapX(0)}" y1="${y1}" x2="${mapX(maxD)}" y2="${y2}" stroke="#10b981" stroke-dasharray="2,3" opacity="0.65" />`;
    if (y1 >= padT + 6 && y1 <= padT + plotH - 4) enthSvg += `<text x="${padL - 7}" y="${y1 + 3.5}" text-anchor="end" font-size="10.5" fill="#059669">${hV}</text>`;
  }
  for (let t = -15; t <= maxTPlot; t += 1) {
    const d = dFromPv(pSat(t), r.P);
    if (d >= 0 && d <= maxD) satPts.push(`${mapX(d)},${mapY(enthalpy(t, d), d)}`);
  }
  const fogSvg = satPts.length > 1 ? `<polygon points="${satPts.join(' ')} ${satPts[satPts.length-1].split(',')[0]},${padT+plotH} ${satPts[0].split(',')[0]},${padT+plotH}" fill="#e2e8f0" opacity="0.55" />` : '';

  [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].forEach(phi => {
    let path = '', lbl = null;
    for (let t = -15; t <= maxTPlot; t += 1.5) {
      const d = dFromPv((phi / 100) * pSat(t), r.P), y = mapY(enthalpy(t, d), d);
      if (d >= 0 && d <= maxD && y >= padT - 20 && y <= padT + plotH + 20) {
        const x = mapX(d); path += (path ? ` L ${x} ${y}` : `M ${x} ${y}`);
        if (d < maxD * 0.85 && y > padT + 18 && y < padT + plotH - 12) lbl = { x, y };
      }
    }
    if (path) {
      phiSvg += `<path d="${path}" fill="none" stroke="${phi === 100 ? '#0284c7' : '#94a3b8'}" stroke-width="${phi === 100 ? '2.6' : '1.1'}" />`;
      if (lbl && (phi % 20 === 0 || phi === 100)) phiSvg += `<text x="${lbl.x + 4}" y="${lbl.y - 4}" font-size="10" font-weight="${phi === 100 ? 'bold' : 'normal'}" fill="${phi === 100 ? '#0284c7' : '#475569'}">${phi}%</text>`;
    }
  });

  for (let t = 0; t <= maxTPlot; t += (maxTPlot > 75 ? 15 : 10)) {
    const dEnd = Math.min(dFromPv(pSat(t), r.P), maxD), y1 = mapY(enthalpy(t, 0), 0);
    if (y1 >= padT && y1 <= padT + plotH) {
      isoSvg += `<line x1="${mapX(0)}" y1="${y1}" x2="${mapX(dEnd)}" y2="${mapY(enthalpy(t, dEnd), dEnd)}" stroke="#f59e0b" stroke-width="1.15" stroke-dasharray="4,3" />`;
      isoSvg += `<text x="${mapX(0) + 5}" y="${y1 - 3.5}" font-size="10" fill="#d97706" font-weight="700">${t}°C</text>`;
    }
  }

  const d1S = Math.max(0, r.state1.d), p1x = mapX(d1S), p1y = mapY(r.state1.h, d1S);
  if (r.state2) {
    const d2S = Math.max(0, r.state2.d), p2x = mapX(d2S), p2y = mapY(r.state2.h, d2S);
    if (r.mode === 'mixing' && r.stateMix) {
      const pmx = mapX(r.stateMix.d), pmy = mapY(r.stateMix.h, r.stateMix.d);
      procSvg += `<line x1="${p1x}" y1="${p1y}" x2="${p2x}" y2="${p2y}" stroke="#8b5cf6" stroke-width="2.4" stroke-dasharray="5,3" />`;
      procSvg += `<circle cx="${pmx}" cy="${pmy}" r="7" fill="#10b981" stroke="#fff" stroke-width="2" /><text x="${pmx + 10}" y="${pmy - 8}" font-size="12" fill="#059669" font-weight="800">Смесь</text>`;
    } else if ((r.mode === 'cooling' || r.mode === 'water_balance') && r.G_cond > 0 && r.state1.dewPoint > r.state2.T) {
      const pdy = mapY(enthalpy(r.state1.dewPoint, d1S), d1S);
      procSvg += `<line x1="${p1x}" y1="${p1y}" x2="${p1x}" y2="${pdy}" stroke="#ef4444" stroke-width="2.5" /><line x1="${p1x}" y1="${pdy}" x2="${p2x}" y2="${p2y}" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4,2" />`;
      procSvg += `<circle cx="${p1x}" cy="${pdy}" r="4.5" fill="#f59e0b" stroke="#fff" /><text x="${p1x + 8}" y="${pdy + 4}" font-size="10.5" fill="#b45309" font-weight="700">Т.росы ${fmt(r.state1.dewPoint,1)}°C</text>`;
    } else {
      procSvg += `<line x1="${p1x}" y1="${p1y}" x2="${p2x}" y2="${p2y}" stroke="#ef4444" stroke-width="2.6" />`;
    }
    procSvg += `<circle cx="${p2x}" cy="${p2y}" r="6.5" fill="#ef4444" stroke="#fff" stroke-width="2" /><text x="${p2x + 9}" y="${p2y + 14}" font-size="12" fill="#dc2626" font-weight="800">2 (${fmt(r.state2.T,1)}°C)</text>`;
  }
  procSvg += `<circle cx="${p1x}" cy="${p1y}" r="6.5" fill="#2563eb" stroke="#fff" stroke-width="2" /><text x="${p1x + 9}" y="${p1y - 8}" font-size="12" fill="#1d4ed8" font-weight="800">1 (${fmt(r.state1.T,1)}°C)</text>`;

  document.getElementById('ma-diagram').innerHTML = `<svg id="ma-svg" width="100%" viewBox="0 0 ${W} ${H}" style="max-width:${W}px; background:#fff; border-radius:8px; border:1px solid #cbd5e1; cursor:crosshair;">
    <defs><clipPath id="ma-clip"><rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" /></clipPath></defs>
    ${gridSvg}<g clip-path="url(#ma-clip)">${fogSvg}${enthSvg}${phiSvg}${isoSvg}${procSvg}
    <line id="ma-cx" stroke="#475569" stroke-dasharray="2,2" visibility="hidden" /><line id="ma-cy" stroke="#475569" stroke-dasharray="2,2" visibility="hidden" /></g>
    <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#475569" stroke-width="1.5" />
    <text x="${padL + plotW/2}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#1e293b" font-weight="700">Влагосодержание d, г/кг с.в.</text>
    <text x="15" y="${padT + plotH/2}" text-anchor="middle" transform="rotate(-90, 15, ${padT + plotH/2})" font-size="12" fill="#1e293b" font-weight="700">${coordMode === 'skew' ? 'Энтальпия I, кДж/кг (135°)' : 'Энтальпия h, кДж/кг'}</text>
  </svg>`;

  const svg = document.getElementById('ma-svg'), tip = document.getElementById('ma-tooltip'), cx = document.getElementById('ma-cx'), cy = document.getElementById('ma-cy');
  svg.addEventListener('mousemove', e => {
    const rect = svg.getBoundingClientRect(), sx = (e.clientX - rect.left) * (W / rect.width), sy = (e.clientY - rect.top) * (H / rect.height);
    if (sx < padL || sx > padL + plotW || sy < padT || sy > padT + plotH) { tip.style.display = 'none'; cx.setAttribute('visibility', 'hidden'); cy.setAttribute('visibility', 'hidden'); return; }
    const d = Math.max(0, invX(sx)), h = invH(sy, d), T = tempFromHD(h, d), pv = pvFromD(d, r.P), phi = (pv / pSat(T)) * 100;
    cx.setAttribute('x1', sx); cx.setAttribute('y1', padT); cx.setAttribute('x2', sx); cx.setAttribute('y2', padT + plotH); cx.setAttribute('visibility', 'visible');
    cy.setAttribute('x1', padL); cy.setAttribute('y1', sy); cy.setAttribute('x2', padL + plotW); cy.setAttribute('y2', sy); cy.setAttribute('visibility', 'visible');
    tip.innerHTML = `<b>t:</b> ${fmt(T, 1)} °C | <b>φ:</b> ${phi > 100 ? '>100% (туман)' : fmt(phi, 1) + '%'}<br><b>d:</b> ${fmt(d, 2)} г/кг | <b>I:</b> ${fmt(h, 1)} кДж/кг<br><b>Точка росы:</b> ${fmt(getDewPoint(pv), 1)} °C`;
    tip.style.display = 'block';
    const wr = document.getElementById('ma-diagram-wrap').getBoundingClientRect();
    tip.style.left = `${Math.max(4, Math.min(e.clientX - wr.left + 14, wr.width - 210))}px`;
    tip.style.top = `${Math.max(4, e.clientY - wr.top - 12)}px`;
  });
  svg.addEventListener('mouseleave', () => { tip.style.display = 'none'; cx.setAttribute('visibility', 'hidden'); cy.setAttribute('visibility', 'hidden'); });
}

