import { fmt, parseNum } from '../../utils.js';

// Типовые свойства хладагентов и сред при кипении (можно выбрать пресет или ввести свои)
const FLUIDS = {
  r507_0: { name: 'R507A (при 0 °C, ~6.1 бар)', rhol: 1150, rhov: 31.5, hfg: 168.0 },
  r507_m10: { name: 'R507A (при -10 °C, ~4.4 бар)', rhol: 1192, rhov: 23.1, hfg: 175.5 },
  r134a_2: { name: 'R134a (при +2 °C, ~3.15 бар)', rhol: 1288, rhov: 15.4, hfg: 197.0 },
  r717_0: { name: 'Аммиак R717 (при 0 °C, ~4.29 бар)', rhol: 638.6, rhov: 3.46, hfg: 1262.0 },
  r290_0: { name: 'Пропан R290 (при 0 °C, ~4.74 бар)', rhol: 528.7, rhov: 10.35, hfg: 374.5 },
  water_100: { name: 'Вода / Пар (при 100 °C, 1.01 бар)', rhol: 958.4, rhov: 0.598, hfg: 2257.0 },
  custom: { name: 'Своя среда (ручной ввод ρl, ρv, r)', rhol: 1150, rhov: 31.5, hfg: 168.0 },
};

export function renderKettle(container) {
  container.innerHTML = [
    '<style>',
    '.kt-grid { display: grid; grid-template-columns: 350px 1fr; gap: 20px; align-items: start; }',
    '@media (max-width: 960px) { .kt-grid { grid-template-columns: 1fr; } }',
    '.kt-card { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; box-shadow: var(--shadow); }',
    '.kt-sec { font-size: 13px; font-weight: 700; color: var(--primary); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0; text-transform: uppercase; letter-spacing: 0.03em; }',
    '.kt-sec:first-child { margin-top: 0; }',
    '.kt-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.kt-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 16px; }',
    '.kt-kpi { background: #0f172a; color: #f8fafc; border-radius: 10px; padding: 13px; border: 1px solid #1e293b; }',
    '.kt-kpi-lbl { font-size: 11px; color: #94a3b8; text-transform: uppercase; }',
    '.kt-kpi-val { font-size: 20px; font-weight: 800; margin: 4px 0 2px; }',
    '.kt-kpi-sub { font-size: 11.5px; color: #cbd5e1; }',
    '.c-ok { color: #34d399; }',
    '.c-warn { color: #fbbf24; }',
    '.c-bad { color: #fb7185; }',
    '.kt-tbl { width: 100%; border-collapse: collapse; font-size: 12.5px; margin-top: 8px; }',
    '.kt-tbl th { background: #1e293b; color: #fff; padding: 8px 9px; text-align: left; }',
    '.kt-tbl td { padding: 8px 9px; border: 1px solid #e2e8f0; }',
    '.kt-tbl tr:nth-child(even) { background: #f8fafc; }',
    '.b-pass { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 11.5px; }',
    '.b-warn { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #fef9c3; color: #854d0e; font-weight: 700; font-size: 11.5px; }',
    '.b-fail { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 11.5px; }',
    '</style>',
    '<div class="kt-grid">',
    '<div class="kt-card">',
    '<div class="kt-sec">1. Тепловая нагрузка и среда</div>',
    '<div class="field"><label>Пресет среды кипения</label><select id="kt-fluid">',
    '<option value="r507_0" selected>R507A (0 °C, ~6.1 бар)</option>',
    '<option value="r507_m10">R507A (-10 °C, ~4.4 бар)</option>',
    '<option value="r134a_2">R134a (+2 °C, ~3.15 бар)</option>',
    '<option value="r717_0">Аммиак R717 (0 °C, ~4.29 бар)</option>',
    '<option value="r290_0">Пропан R290 (0 °C, ~4.74 бар)</option>',
    '<option value="water_100">Вода / Пар (100 °C, 1.01 бар)</option>',
    '<option value="custom">Своя среда (ручной ввод)</option>',
    '</select></div>',
    '<div class="kt-row2" style="margin-top:10px;">',
    '<div class="field"><label>Мощность Q, кВт</label><input type="number" id="kt-q" step="any" value="2800"></div>',
    '<div class="field"><label>Доля флэш-пара x<sub>in</sub>, %</label><input type="number" id="kt-xin" step="any" value="0"></div>',
    '</div>',
    '<div class="kt-row2" style="margin-top:10px;">',
    '<div class="field"><label>ρ<sub>l</sub> жидкости, кг/м³</label><input type="number" id="kt-rhol" step="any" value="1150"></div>',
    '<div class="field"><label>ρ<sub>v</sub> пара, кг/м³</label><input type="number" id="kt-rhov" step="any" value="31.5"></div>',
    '</div>',
    '<div class="kt-row2" style="margin-top:10px;">',
    '<div class="field"><label>Теплота парообр. r, кДж/кг</label><input type="number" id="kt-hfg" step="any" value="168"></div>',
    '<div class="field"><label>Фактор K (Саудерс–Браун)</label><select id="kt-k">',
    '<option value="0.035" selected>0.035 м/с (Чиллер без демистера)</option>',
    '<option value="0.045">0.045 м/с (Ребойлер без демистера)</option>',
    '<option value="0.085">0.085 м/с (С каплеотбойником)</option>',
    '</select></div>',
    '</div>',
    '<div class="kt-sec">2. Геометрия пучка и корпуса</div>',
    '<div class="kt-row2">',
    '<div class="field"><label>Диаметр пучка D<sub>b</sub>, мм</label><input type="number" id="kt-db" step="any" value="850"></div>',
    '<div class="field"><label>Длина пучка L<sub>eff</sub>, м</label><input type="number" id="kt-leff" step="any" value="6.0"></div>',
    '</div>',
    '<div class="kt-row2" style="margin-top:10px;">',
    '<div class="field"><label>Диаметр корпуса D<sub>k</sub>, мм</label><input type="number" id="kt-dk" step="any" value="1250"></div>',
    '<div class="field"><label>Уровень над пучком h<sub>weir</sub>, мм</label><input type="number" id="kt-hweir" step="any" value="85"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Нижний зазор пучок–корпус c<sub>bot</sub>, мм</label><input type="number" id="kt-cbot" step="any" value="35"></div>',
    '<div class="kt-sec">3. Патрубки (проверка ρv²)</div>',
    '<div class="kt-row2">',
    '<div class="field"><label>Кол-во паровых патрубков</label><select id="kt-nnoz"><option value="1">1 шт.</option><option value="2" selected>2 шт. (рек. при L > 4.5 м)</option><option value="3">3 шт.</option></select></div>',
    '<div class="field"><label>Внутр. Ø парового пат., мм</label><input type="number" id="kt-dnoz-v" step="any" value="257"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Внутр. Ø входного пат. жидкости, мм</label><input type="number" id="kt-dnoz-l" step="any" value="154"></div>',
    '<button type="button" class="btn btn-primary" id="btn-kt-calc" style="margin-top:16px;width:100%;">Проверить геометрию Kettle и ρv²</button>',
    '</div>',
    '<div class="kt-card" id="kt-results-area"></div>',
    '</div>',
  ].join('');
  const fluidEl = document.getElementById('kt-fluid');
  fluidEl.addEventListener('change', () => {
    const f = FLUIDS[fluidEl.value];
    if (f && fluidEl.value !== 'custom') {
      document.getElementById('kt-rhol').value = f.rhol;
      document.getElementById('kt-rhov').value = f.rhov;
      document.getElementById('kt-hfg').value = f.hfg;
    }
    runKettleCalc();
  });

  document.getElementById('btn-kt-calc').addEventListener('click', runKettleCalc);

  function runKettleCalc() {
    const Q_kW = parseNum(document.getElementById('kt-q').value);
    const xin = Math.max(0, Math.min(95, parseNum(document.getElementById('kt-xin').value) || 0)) / 100;
    const rhol = parseNum(document.getElementById('kt-rhol').value);
    const rhov = parseNum(document.getElementById('kt-rhov').value);
    const hfg = parseNum(document.getElementById('kt-hfg').value);
    const K = parseNum(document.getElementById('kt-k').value);

    const Db = parseNum(document.getElementById('kt-db').value); // мм
    const Leff = parseNum(document.getElementById('kt-leff').value); // м
    const Dk = parseNum(document.getElementById('kt-dk').value); // мм
    const hWeir = parseNum(document.getElementById('kt-hweir').value) || 85;
    const cBot = parseNum(document.getElementById('kt-cbot').value) || 35;

    const nNoz = parseInt(document.getElementById('kt-nnoz').value, 10) || 1;
    const dNozV = parseNum(document.getElementById('kt-dnoz-v').value); // мм
    const dNozL = parseNum(document.getElementById('kt-dnoz-l').value); // мм

    if ([Q_kW, rhol, rhov, hfg, K, Db, Leff, Dk, dNozV, dNozL].some(x => !isFinite(x) || x <= 0)) {
      return alert('Проверьте, что все основные размеры, мощность и плотности > 0.');
    }
    if (rhol <= rhov) {
      return alert('Плотность жидкости ρl должна быть больше плотности пара ρv.');
    }

    // Шаг A: Максимальная скорость сепарации по Саудерсу–Брауну (м/с)
    const Vmax = K * Math.sqrt((rhol - rhov) / rhov);

    // Шаг B: Массовый и объёмный расход пара (с учётом входного флэш-пара x_in)
    const mEvap = Q_kW / hfg; // испарившийся пар, кг/с
    const mTotal = mEvap / (1 - xin); // общий расход на входе, кг/с
    const mvTotal = mTotal * xin + mEvap; // суммарный пар на выходе, кг/с
    const Qv = mvTotal / rhov; // м³/с

    // Шаг C: Минимальная ширина зеркала испарения W_min (мм)
    const Wmin_mm = (Qv / (Vmax * Leff)) * 1000;

    // Шаг D: Геометрия уровня жидкости и парового купола
    const Hliq = cBot + Db + hWeir; // высота уровня жидкости от низа корпуса, мм
    if (Hliq >= Dk - 50) {
      return alert('Уровень жидкости H_liq (' + fmt(Hliq, 0) + ' мм) превышает диаметр корпуса D_k (' + fmt(Dk, 0) + ' мм)! Увеличьте D_k.');
    }

    const Wactual_mm = 2 * Math.sqrt(Hliq * (Dk - Hliq));
    const Hdome_mm = Dk - Hliq;
    const domeRatioPct = (Hdome_mm / Dk) * 100;
    const Vactual = Qv / ((Wactual_mm / 1000) * Leff);

    // Подбор рекомендуемого минимального D_k (шаг 50 мм), удовлетворяющего W_actual >= W_min и H_dome >= 0.40 * D_k
    let Dk_rec = Math.ceil((Hliq / 0.60) / 50) * 50;
    while (2 * Math.sqrt(Hliq * (Dk_rec - Hliq)) < Wmin_mm || (Dk_rec - Hliq) < 350) {
      Dk_rec += 50;
    }

    // Проверка скорости вдоль купола (продольный снос капель к патрубку)
    const Rk = (Dk / 1000) / 2;
    const hDomM = Hdome_mm / 1000;
    const theta = 2 * Math.acos(Math.max(-1, Math.min(1, (Rk - hDomM) / Rk)));
    const Adome = 0.5 * Rk * Rk * (theta - Math.sin(theta)); // площадь сегмента купола, м²
    const Vlong = (Qv / (2 * nNoz)) / Math.max(0.01, Adome); // продольная скорость к каждому патрубку, м/с

    // Проверка патрубков (ρv²)
    const Av = nNoz * (Math.PI * Math.pow(dNozV / 1000, 2) / 4);
    const VnozV = Qv / Av;
    const rhov2_V = rhov * VnozV * VnozV; // Па

    const Al = Math.PI * Math.pow(dNozL / 1000, 2) / 4;
    const rhoIn = xin > 0 ? 1 / (xin / rhov + (1 - xin) / rhol) : rhol;
    const VnozL = (mTotal / rhoIn) / Al;
    const rhov2_L = rhoIn * VnozL * VnozL; // Па
    // Построение наглядного SVG-чертежа поперечного сечения Kettle
    const S = 250, cx = 135, cy = 125, rPx = 98;
    const scale = (rPx * 2) / Dk;

    const rBundlePx = (Db / 2) * scale;
    const yBottomPx = cy + rPx;
    const yBundleCenterPx = yBottomPx - (cBot + Db / 2) * scale;
    const yLiqPx = yBottomPx - Hliq * scale;
    const halfChordPx = (Wactual_mm / 2) * scale;

    const svgCross =
      '<svg width="310" height="250" viewBox="0 0 310 250" style="max-width:100%;height:auto;display:block;margin:0 auto;">' +
        '<defs>' +
          '<clipPath id="shell-clip"><circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '"/></clipPath>' +
        '</defs>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>' +
        '<rect x="' + (cx - rPx) + '" y="' + yLiqPx + '" width="' + (rPx * 2) + '" height="' + (rPx * 2) + '" fill="#bae6fd" opacity="0.75" clip-path="url(#shell-clip)"/>' +
        '<line x1="' + (cx - halfChordPx) + '" y1="' + yLiqPx + '" x2="' + (cx + halfChordPx) + '" y2="' + yLiqPx + '" stroke="#0284c7" stroke-width="2.5"/>' +
        '<circle cx="' + cx + '" cy="' + yBundleCenterPx + '" r="' + rBundlePx + '" fill="#fed7aa" stroke="#c2410c" stroke-width="2" stroke-dasharray="4,2"/>' +
        '<text x="' + cx + '" y="' + (yBundleCenterPx + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Пучок D_b=' + fmt(Db, 0) + '</text>' +
        '<text x="' + cx + '" y="' + (yLiqPx - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">W = ' + fmt(Wactual_mm, 0) + ' мм</text>' +
        '<line x1="' + (cx + rPx + 14) + '" y1="' + (cy - rPx) + '" x2="' + (cx + rPx + 14) + '" y2="' + yLiqPx + '" stroke="#10b981" stroke-width="2"/>' +
        '<text x="' + (cx + rPx + 20) + '" y="' + ((cy - rPx + yLiqPx) / 2 + 4) + '" font-size="10.5" font-weight="700" fill="#047857">H_dome ' + fmt(domeRatioPct, 0) + '%</text>' +
        '<text x="' + cx + '" y="' + (cy - rPx - 8) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Корпус D_k = ' + fmt(Dk, 0) + ' мм</text>' +
      '</svg>';

    const badge = (ok, warn = false) =>
      ok ? '<span class="b-pass">✅ Норма</span>' : warn ? '<span class="b-warn">⚠️ Внимание</span>' : '<span class="b-fail">❌ Превышение</span>';

    const wOk = Wactual_mm >= Wmin_mm;
    const domeOk = domeRatioPct >= 40 && Hdome_mm >= 350;
    const longOk = Vlong <= 4.5;
    const nozVOk = rhov2_V <= 3700;
    const nozLOk = xin > 0 ? rhov2_L <= 1200 : rhov2_L <= 2500;

    document.getElementById('kt-results-area').innerHTML =
      '<div class="kt-kpis">' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Макс. скорость V<sub>max</sub></div><div class="kt-kpi-val c-ok">' + fmt(Vmax, 3) + ' м/с</div><div class="kt-kpi-sub">Факт V<sub>act</sub> = ' + fmt(Vactual, 3) + ' м/с</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Ширина зеркала W</div><div class="kt-kpi-val ' + (wOk ? 'c-ok' : 'c-bad') + '">' + fmt(Wactual_mm, 0) + ' мм</div><div class="kt-kpi-sub">Мин. W<sub>min</sub> = ' + fmt(Wmin_mm, 0) + ' мм</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Купол H<sub>dome</sub></div><div class="kt-kpi-val ' + (domeOk ? 'c-ok' : 'c-warn') + '">' + fmt(Hdome_mm, 0) + ' мм</div><div class="kt-kpi-sub">' + fmt(domeRatioPct, 1) + '% от D<sub>k</sub> (рек. ≥ 40%)</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Расход пара m<sub>v</sub></div><div class="kt-kpi-val" style="color:#38bdf8;">' + fmt(mvTotal, 2) + ' кг/с</div><div class="kt-kpi-sub">Q<sub>v</sub> = ' + fmt(Qv * 3600, 0) + ' м³/ч</div></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:16px;">' +
        '<div>' + svgCross + '</div>' +
        '<div style="font-size:13px;line-height:1.55;color:#334155;">' +
          '<div style="font-weight:700;color:var(--primary);margin-bottom:6px;">Геометрическая сводка (Palen & Small / Saunders):</div>' +
          '<div>• Высота уровня жидкости H<sub>liq</sub>: <b>' + fmt(Hliq, 0) + ' мм</b></div>' +
          '<div>• Отношение диаметров D<sub>k</sub> / D<sub>b</sub>: <b>' + fmt(Dk / Db, 2) + '</b> (типовое 1.35–1.60)</div>' +
          '<div>• Мин. рекомендуемый D<sub>k</sub> по критериям: <b>' + fmt(Dk_rec, 0) + ' мм</b></div>' +
          '<div style="margin-top:8px;padding:8px;background:#fff;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;">' +
            (Leff > 4.5 && nNoz < 2 ? '⚠️ При длине пучка L > 4.5 м рекомендуется ставить <b>минимум 2 паровых патрубка</b> (на 1/4 и 3/4 длины).' : '✅ Конфигурация паровых патрубков (' + nNoz + ' шт.) соответствует длине пучка ' + fmt(Leff, 1) + ' м.') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="kt-sec">Чек-лист скоростей и импульса потока ρv² (TEMA / HTRI)</div>' +
      '<div style="overflow-x:auto;"><table class="kt-tbl"><thead><tr><th>Параметр / Зона</th><th>Расчёт</th><th>Допуск (TEMA / HTRI)</th><th>Статус</th></tr></thead><tbody>' +
        '<tr><td>Ширина сепарации W<sub>actual</sub></td><td><b>' + fmt(Wactual_mm, 0) + ' мм</b></td><td>≥ W<sub>min</sub> (' + fmt(Wmin_mm, 0) + ' мм)</td><td>' + badge(wOk) + '</td></tr>' +
        '<tr><td>Высота купола H<sub>dome</sub></td><td><b>' + fmt(Hdome_mm, 0) + ' мм (' + fmt(domeRatioPct, 1) + '%)</b></td><td>≥ 40% D<sub>k</sub> и ≥ 350 мм</td><td>' + badge(domeOk, !domeOk && Hdome_mm >= 300) + '</td></tr>' +
        '<tr><td>Продольная скорость в куполе</td><td><b>' + fmt(Vlong, 2) + ' м/с</b></td><td>≤ 3.5–4.5 м/с (без уноса)</td><td>' + badge(longOk, !longOk && Vlong <= 5.5) + '</td></tr>' +
        '<tr><td>Паровой патрубок (' + nNoz + ' шт.): ρ<sub>v</sub>v²</td><td><b>' + fmt(rhov2_V, 0) + ' Па</b> (' + fmt(VnozV, 1) + ' м/с)</td><td>≤ 2200–3700 Па (макс 5950)</td><td>' + badge(nozVOk, !nozVOk && rhov2_V <= 5950) + '</td></tr>' +
        '<tr><td>Входной патрубок (' + (xin > 0 ? '2-фазн.' : 'жидк.') + '): ρv²</td><td><b>' + fmt(rhov2_L, 0) + ' Па</b> (' + fmt(VnozL, 2) + ' м/с)</td><td>' + (xin > 0 ? '≤ 1200 Па (с отбойником)' : '≤ 1500–2500 Па') + '</td><td>' + badge(nozLOk, !nozLOk && rhov2_L <= 3500) + '</td></tr>' +
      '</tbody></table></div>';
  }

  runKettleCalc();
}
