import { fmt, parseNum } from '../../utils.js';

// Пресеты сред с типичной скоростью отложения φ_d [м²·К/(Вт·сут)] и опорным сдвигом τ_ref = 50 Па
const FLUID_PRESETS = {
  cooling_clean: {
    name: 'Оборотная вода (обработанная, градирня)',
    phi_d: 2.5e-6,
    rf50: 0.00003,
    rf_tema: 0.00018,
    note: 'Асимптотическое загрязнение (взвеси + биоплёнка). При τ_w ≥ 30–50 Па поток эффективно смывает отложения (HEI Tech Sheet 141).',
  },
  river_water: {
    name: 'Речная / морская вода (взвеси, ил, биообрастание)',
    phi_d: 6.0e-6,
    rf50: 0.00006,
    rf_tema: 0.00035,
    note: 'Высокое содержание взвесей. Критически важно поддерживать касательное напряжение τ_w ≥ 40–50 Па и не допускать завышения запаса поверхности.',
  },
  glycol: {
    name: 'Водогликолевый раствор (ингибированный)',
    phi_d: 1.0e-6,
    rf50: 0.000015,
    rf_tema: 0.00009,
    note: 'Низкая склонность к отложениям; основной риск — снижение τ_w при росте вязкости на холодных режимах.',
  },
  hydrocarbon: {
    name: 'Лёгкие углеводороды / нефтепродукты',
    phi_d: 4.0e-6,
    rf50: 0.00005,
    rf_tema: 0.00026,
    note: 'Партикулярное и парафинистое загрязнение. Высокий сдвиг τ_w резко снижает равновесный слой R_f* (Bott, 1995).',
  },
  hard_scale: {
    name: 'Жёсткая вода (кристаллизация CaCO₃ / CaSO₄)',
    phi_d: 4.5e-6,
    rf50: 0.00009,
    rf_tema: 0.00035,
    isCrystal: true,
    note: 'Внимание: при высокой температуре стенки (T_w > 60–65 °C) кристаллическая накипь спекается и слабо смывается потоком — контролируйте T_w!',
  },
};

export function renderFouling(container) {
  container.innerHTML = [
    '<style>',
    '.fl-grid { display: grid; grid-template-columns: 350px 1fr; gap: 20px; align-items: start; }',
    '@media (max-width: 960px) { .fl-grid { grid-template-columns: 1fr; } }',
    '.fl-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); }',
    '.fl-sec { font-size: 13px; font-weight: 700; color: var(--primary); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.fl-sec:first-child { margin-top: 0; }',
    '.fl-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.fl-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 12px; margin-bottom: 16px; }',
    '.fl-kpi { background: #0f172a; color: #f8fafc; border-radius: 10px; padding: 14px; border: 1px solid #1e293b; }',
    '.fl-kpi-lbl { font-size: 11.5px; color: #94a3b8; text-transform: uppercase; }',
    '.fl-kpi-val { font-size: 21px; font-weight: 800; margin: 4px 0 2px; }',
    '.fl-kpi-sub { font-size: 11.5px; color: #cbd5e1; }',
    '.c-good { color: #34d399; }',
    '.c-warn { color: #fbbf24; }',
    '.c-bad { color: #fb7185; }',
    '.fl-banner { padding: 13px 15px; border-radius: 8px; margin-bottom: 16px; font-size: 13.5px; line-height: 1.5; border: 1px solid transparent; }',
    '.b-self { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }',
    '.b-mod { background: #fefce8; border-color: #fde047; color: #854d0e; }',
    '.b-risk { background: #fef2f2; border-color: #fecaca; color: #991b1b; }',
    '.fl-tbl { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 8px; }',
    '.fl-tbl th { background: #1e293b; color: #fff; padding: 8px 9px; text-align: left; }',
    '.fl-tbl td { padding: 8px 9px; border: 1px solid #e2e8f0; }',
    '.fl-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.tq-box { width: 100%; min-height: 155px; font-family: monospace; font-size: 12px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; background: #f8fafc; color: #1e293b; resize: vertical; line-height: 1.45; box-sizing: border-box; }',
    '.tq-btns { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }',
    '</style>',
    '<div class="fl-grid">',
    '<div class="fl-card">',
    '<div class="fl-sec">1. Ваш аппарат (Высокий U / GPHE)</div>',
    '<div class="fl-row2">',
    '<div class="field"><label>Чистый U<sub>clean</sub>, Вт/(м²·К)</label><input type="number" id="fl-u1" step="any" value="6000"></div>',
    '<div class="field"><label>Перепад ΔP (канал), кПа</label><input type="number" id="fl-dp1" step="any" value="45"></div>',
    '</div>',
    '<div class="fl-row2" style="margin-top:10px;">',
    '<div class="field"><label>Экв. диаметр D<sub>h</sub>, мм</label><input type="number" id="fl-dh1" step="any" value="5.0"></div>',
    '<div class="field"><label>Длина хода L, м</label><input type="number" id="fl-l1" step="any" value="1.1"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;background:#fff7ed;padding:10px;border-radius:8px;border:1px solid #fed7aa;">',
    '<label style="color:#9a3412;">Ловушка «запаса» (+% пластин): <b id="fl-margin-lbl">0%</b></label>',
    '<input type="range" id="fl-margin" min="0" max="60" step="5" value="0" style="width:100%;margin-top:4px;">',
    '<div style="font-size:11px;color:#9a3412;margin-top:2px;">Показывает падение τ<sub>w</sub> при добавлении лишних пластин</div>',
    '</div>',
    '<div class="fl-sec">2. Среда и модель загрязнения</div>',
    '<div class="field"><label>Тип среды (Kern–Seaton / Bott)</label><select id="fl-fluid">',
    '<option value="cooling_clean" selected>Оборотная вода (градирня)</option>',
    '<option value="river_water">Речная / морская вода (взвеси)</option>',
    '<option value="glycol">Водогликолевый раствор</option>',
    '<option value="hydrocarbon">Лёгкие углеводороды / масла</option>',
    '<option value="hard_scale">Жёсткая вода (CaCO₃ / накипь)</option>',
    '</select></div>',
    '<div class="field" style="margin-top:10px;"><label>Тестовый слой R<sub>f</sub> для оценки «иллюзии», м²·К/Вт</label><input type="number" id="fl-rf-test" step="any" value="0.0001"></div>',
    '<div class="fl-sec">3. Опорный аппарат для сравнения (Низкий U)</div>',
    '<div class="fl-row2">',
    '<div class="field"><label>Чистый U<sub>ref</sub>, Вт/(м²·К)</label><input type="number" id="fl-u2" step="any" value="1000"></div>',
    '<div class="field"><label>Сдвиг τ<sub>w,ref</sub>, Па</label><input type="number" id="fl-tau2" step="any" value="5"></div>',
    '</div>',
    '<button type="button" class="btn btn-primary" id="btn-fl-calc" style="margin-top:16px;width:100%;">Рассчитать сдвиг τ<sub>w</sub> и кривую 365 дн.</button>',
    '</div>',
    '<div class="fl-card" id="fl-results-area"></div>',
    '</div>',
  ].join('');
  const marginSlider = document.getElementById('fl-margin');
  const marginLbl = document.getElementById('fl-margin-lbl');

  marginSlider.addEventListener('input', () => {
    marginLbl.textContent = '+' + marginSlider.value + '%';
    runFoulingCalc();
  });

  document.getElementById('fl-fluid').addEventListener('change', runFoulingCalc);
  document.getElementById('btn-fl-calc').addEventListener('click', runFoulingCalc);

  function runFoulingCalc() {
    const U1_base = parseNum(document.getElementById('fl-u1').value);
    const dP1_kPa = parseNum(document.getElementById('fl-dp1').value);
    const Dh_mm = parseNum(document.getElementById('fl-dh1').value);
    const L_m = parseNum(document.getElementById('fl-l1').value);
    const marginPct = parseNum(marginSlider.value) || 0;

    const U2 = parseNum(document.getElementById('fl-u2').value);
    const tau2 = parseNum(document.getElementById('fl-tau2').value);
    const rfTest = Math.max(0, parseNum(document.getElementById('fl-rf-test').value) || 0.0001);
    const fluid = FLUID_PRESETS[document.getElementById('fl-fluid').value];

    if ([U1_base, dP1_kPa, Dh_mm, L_m, U2, tau2].some(x => !isFinite(x) || x <= 0)) {
      return alert('Проверьте, что U, ΔP, Dh, L и τ_w больше 0.');
    }

    // Влияние «запаса» поверхности (+M% каналов -> v падает в (1+M) раз, ΔP ~ v^1.75, τ_w ~ ΔP)
    const areaFactor = 1 + marginPct / 100;
    const vRatio = 1 / areaFactor;
    const dP1_eff_kPa = dP1_kPa * Math.pow(vRatio, 1.75);
    const U1_eff = U1_base * Math.pow(vRatio, 0.45); // снижение α со стороны канала

    // Касательное напряжение на стенке: τ_w = (ΔP * D_h) / (4 * L)
    const tau1 = ((dP1_eff_kPa * 1000) * (Dh_mm / 1000)) / (4 * L_m);

    // Оценка режима самоочистки по HEI Tech Sheet 141
    let bannerCls = 'b-self';
    let shearStatus = '✅ Режим самоочистки (τ_w ≥ 30 Па)';
    let shearDesc = 'Высокое касательное напряжение (' + fmt(tau1, 1) + ' Па) непрерывно срывает частицы и биоплёнку, удерживая слой загрязнения на минимальном плато.';
    let kpiColor = 'c-good';

    if (tau1 < 15) {
      bannerCls = 'b-risk';
      shearStatus = '🚨 Зона интенсивного загрязнения (τ_w < 15 Па)';
      shearDesc = 'Низкий сдвиг (' + fmt(tau1, 1) + ' Па) недостаточен для смыва отложений. Высокий риск быстрого заиливания' + (marginPct > 0 ? ' (вызвано завышением числа пластин на +' + marginPct + '%!).' : '.');
      kpiColor = 'c-bad';
    } else if (tau1 < 30) {
      bannerCls = 'b-mod';
      shearStatus = '⚠️ Пограничный режим (15 ≤ τ_w < 30 Па)';
      shearDesc = 'Умеренный сдвиг (' + fmt(tau1, 1) + ' Па). Для чистых вод допустимо, но для речной/оборотной воды желательно τ_w ≥ 30–50 Па.';
      kpiColor = 'c-warn';
    }

    // 1. «Иллюзия»: одинаковый фиксированный слой R_f_test на обоих аппаратах
    const U1_ill = 1 / (1 / U1_eff + rfTest);
    const U2_ill = 1 / (1 / U2 + rfTest);
    const drop1_ill = ((U1_eff - U1_ill) / U1_eff) * 100;
    const drop2_ill = ((U2 - U2_ill) / U2) * 100;

    // 2. «Реальность» (модель Керна–Ситона): R_f* ~ 1 / τ_w^0.85, постоянная времени τ_c = R_f* / φ_d
    const shearExp = fluid.isCrystal ? 0.35 : 0.85;
    const rf1_star = fluid.rf50 * Math.pow(50 / Math.max(2, tau1), shearExp);
    const rf2_star = fluid.rf50 * Math.pow(50 / Math.max(2, tau2), shearExp);

    const tc1 = rf1_star / fluid.phi_d; // суток
    const tc2 = rf2_star / fluid.phi_d; // суток

    const U1_real = 1 / (1 / U1_eff + rf1_star);
    const U2_real = 1 / (1 / U2 + rf2_star);
    const drop1_real = ((U1_eff - U1_real) / U1_eff) * 100;
    const drop2_real = ((U2 - U2_real) / U2) * 100;

    // Расчёт 365-дневной кривой падения ΔU(t)/U_clean (%) и поиск точки пересечения
    const daysMax = 365;
    const steps = 73;
    let path1 = '', path2 = '';
    let maxDrop = Math.max(25, drop1_real * 1.15, drop2_real * 1.15);
    let crossoverDay = null;

    const W = 560, H = 220, pL = 48, pR = 20, pT = 20, pB = 36;
    const pw = W - pL - pR, ph = H - pT - pB;

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * daysMax;
      const rf1_t = rf1_star * (1 - Math.exp(-t / tc1));
      const rf2_t = rf2_star * (1 - Math.exp(-t / tc2));

      const d1 = ((U1_eff * rf1_t) / (1 + U1_eff * rf1_t)) * 100;
      const d2 = ((U2 * rf2_t) / (1 + U2 * rf2_t)) * 100;

      if (i > 1 && crossoverDay === null && d2 >= d1) {
        crossoverDay = Math.round(t);
      }

      const x = pL + (t / daysMax) * pw;
      const y1 = pT + ph - (d1 / maxDrop) * ph;
      const y2 = pT + ph - (d2 / maxDrop) * ph;

      path1 += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y1.toFixed(1);
      path2 += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y2.toFixed(1);
    }

    let gridSvg = '';
    for (let g = 0; g <= 4; g++) {
      const val = (maxDrop / 4) * g;
      const y = pT + ph - (g / 4) * ph;
      gridSvg += '<line x1="' + pL + '" y1="' + y + '" x2="' + (W - pR) + '" y2="' + y + '" stroke="#e2e8f0" stroke-width="1"/>';
      gridSvg += '<text x="' + (pL - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + fmt(val, 0) + '%</text>';
    }
    [0, 90, 180, 270, 365].forEach(d => {
      const x = pL + (d / daysMax) * pw;
      gridSvg += '<text x="' + x + '" y="' + (H - 14) + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + d + ' дн.</text>';
    });
    const crossText = crossoverDay
      ? 'На <b>' + crossoverDay + '-е сутки</b> низкоскоростной аппарат (U = ' + fmt(U2, 0) + ') догоняет и обгоняет GPHE по относительному падению теплопередачи, так как его слой продолжает расти, а GPHE уже вышел на плато (' + fmt(tc1, 0) + ' сут.).'
      : 'В заданных условиях аппарат с высоким сдвигом (τ_w = ' + fmt(tau1, 1) + ' Па) удерживает меньшее равновесное загрязнение R_f* = ' + rf1_star.toExponential(2) + ' м²·К/Вт.';

    const tqLines = [
      'ОБОСНОВАНИЕ УСТОЙЧИВОСТИ К ЗАГРЯЗНЕНИЮ (МОДЕЛЬ КЕРНА–СИТОНА / HEI TECH SHEET 141)',
      '1. Гидродинамический режим аппарата (U_clean = ' + fmt(U1_eff, 0) + ' Вт/(м2*К)):',
      '   - Перепад давления в канале: ' + fmt(dP1_eff_kPa, 1) + ' кПа; D_h = ' + fmt(Dh_mm, 1) + ' мм; L = ' + fmt(L_m, 2) + ' м',
      '   - Касательное напряжение на стенке: tau_w = ' + fmt(tau1, 1) + ' Па (' + shearStatus.replace(/^[^\wА-Яа-я]+/, '') + ')',
      '2. Разделение чувствительности и скорости загрязнения:',
      '   - При одинаковом условном слое R_f = ' + rfTest + ' м2*К/Вт: снижение U составляет ' + fmt(drop1_ill, 1) + '% (для U=' + fmt(U1_eff, 0) + ') против ' + fmt(drop2_ill, 1) + '% (для U=' + fmt(U2, 0) + ').',
      '   - Однако по модели Керна–Ситона (dR_f/dt = phi_d - b*R_f, b ~ tau_w) скорость смыва отложений пропорциональна tau_w.',
      '   - Равновесное плато загрязнения R_f*: ' + rf1_star.toExponential(2) + ' м2*К/Вт (постоянная времени ' + fmt(tc1, 0) + ' сут.) против ' + rf2_star.toExponential(2) + ' м2*К/Вт (' + fmt(tc2, 0) + ' сут.) у низкоскоростного ТО.',
      '3. Вывод: Высокий коэффициент U в GPHE является следствием высокой турбулентности и tau_w, что физически ограничивает толщину отложений и предотвращает прогрессирующее заиливание (Kern & Seaton, 1959; T.R. Bott, 1995; HEI Tech Sheet 141).'
    ].join('\n');

    document.getElementById('fl-results-area').innerHTML =
      '<div class="fl-kpis">' +
        '<div class="fl-kpi"><div class="fl-kpi-lbl">Сдвиг на стенке τ<sub>w</sub></div><div class="fl-kpi-val ' + kpiColor + '">' + fmt(tau1, 1) + ' Па</div><div class="fl-kpi-sub">Норма самоочистки ≥ 30–50 Па</div></div>' +
        '<div class="fl-kpi"><div class="fl-kpi-lbl">Плато R<sub>f</sub>* (Реальность)</div><div class="fl-kpi-val c-good">' + (rf1_star * 1e5).toFixed(2) + '·10⁻⁵</div><div class="fl-kpi-sub">Против ' + (rf2_star * 1e5).toFixed(2) + '·10⁻⁵ у U=' + fmt(U2, 0) + '</div></div>' +
        '<div class="fl-kpi"><div class="fl-kpi-lbl">Выход на плато (τ<sub>c</sub>)</div><div class="fl-kpi-val" style="color:#38bdf8;">' + fmt(tc1, 0) + ' сут.</div><div class="fl-kpi-sub">Низкий U растёт ~' + fmt(tc2, 0) + ' сут.</div></div>' +
        '<div class="fl-kpi"><div class="fl-kpi-lbl">Потеря U на плато</div><div class="fl-kpi-val ' + (drop1_real <= drop2_real ? 'c-good' : 'c-warn') + '">-' + fmt(drop1_real, 1) + '%</div><div class="fl-kpi-sub">Против -' + fmt(drop2_real, 1) + '% у U=' + fmt(U2, 0) + '</div></div>' +
      '</div>' +
      '<div class="fl-banner ' + bannerCls + '"><b>' + shearStatus + '</b><br>' + shearDesc + '</div>' +
      '<div class="fl-sec">Динамика падения теплопередачи ΔU(t)/U<sub>clean</sub> за 365 дней (Керн–Ситон)</div>' +
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;margin-bottom:14px;">' +
        '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:100%;height:auto;display:block;margin:0 auto;">' +
          gridSvg +
          '<path d="' + path1 + '" fill="none" stroke="#10b981" stroke-width="3"/>' +
          '<path d="' + path2 + '" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6,4"/>' +
        '</svg>' +
        '<div style="display:flex;justify-content:center;gap:18px;font-size:12px;margin-top:6px;flex-wrap:wrap;">' +
          '<span><b style="color:#10b981;">━━</b> Высокий U (' + fmt(U1_eff, 0) + ' Вт/м²К, τ<sub>w</sub>=' + fmt(tau1, 0) + ' Па)</span>' +
          '<span><b style="color:#ef4444;">┅┅</b> Низкий U (' + fmt(U2, 0) + ' Вт/м²К, τ<sub>w</sub>=' + fmt(tau2, 0) + ' Па)</span>' +
        '</div>' +
        '<div style="font-size:12.5px;color:#334155;margin-top:8px;text-align:center;">' + crossText + '</div>' +
      '</div>' +
      '<div class="fl-sec">Сравнение: «Иллюзия» (один слой R<sub>f</sub>) против «Реальности» (смыв потоком)</div>' +
      '<div style="overflow-x:auto;"><table class="fl-tbl"><thead><tr><th>Показатель</th><th>Ваш ТО (U = ' + fmt(U1_eff, 0) + ')</th><th>Опорный ТО (U = ' + fmt(U2, 0) + ')</th></tr></thead><tbody>' +
        '<tr><td>Касательное напряжение τ<sub>w</sub></td><td><b>' + fmt(tau1, 1) + ' Па</b></td><td>' + fmt(tau2, 1) + ' Па</td></tr>' +
        '<tr><td><b>1. Иллюзия:</b> падение U при R<sub>f</sub> = ' + rfTest + '</td><td style="color:#b91c1c;">-' + fmt(drop1_ill, 1) + '% (U = ' + fmt(U1_ill, 0) + ')</td><td>-' + fmt(drop2_ill, 1) + '% (U = ' + fmt(U2_ill, 0) + ')</td></tr>' +
        '<tr><td><b>2. Реальность:</b> равновесное R<sub>f</sub>*</td><td style="color:#047857;"><b>' + rf1_star.toExponential(2) + ' м²·К/Вт</b></td><td>' + rf2_star.toExponential(2) + ' м²·К/Вт</td></tr>' +
        '<tr><td><b>2. Реальность:</b> падение U на плато</td><td style="color:#047857;"><b>-' + fmt(drop1_real, 1) + '% (U = ' + fmt(U1_real, 0) + ')</b></td><td>-' + fmt(drop2_real, 1) + '% (U = ' + fmt(U2_real, 0) + ')</td></tr>' +
      '</tbody></table></div>' +
      '<div class="fl-sec" style="margin-top:18px;">Готовое обоснование для заказчика / TQ (Kern–Seaton, Bott, HEI)</div>' +
      '<textarea class="tq-box" id="fl-tq-box" readonly>' + tqLines + '</textarea>' +
      '<div class="tq-btns"><button type="button" class="btn btn-primary" id="btn-fl-copy">📋 Копировать текст обоснования</button></div>';

    document.getElementById('btn-fl-copy').addEventListener('click', async () => {
      const box = document.getElementById('fl-tq-box');
      try {
        await navigator.clipboard.writeText(box.value);
        const btn = document.getElementById('btn-fl-copy');
        const old = btn.textContent;
        btn.textContent = '✅ Скопировано!';
        setTimeout(() => { btn.textContent = old; }, 2000);
      } catch { box.select(); document.execCommand('copy'); }
    });
  }

  runFoulingCalc();
}
