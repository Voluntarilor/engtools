import { fmt, parseNum } from '../../utils.js';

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
    '.b-pass { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.b-warn { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #fef9c3; color: #854d0e; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.b-fail { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 11.5px; white-space: nowrap; }',
    '.kt-diag { background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid #dc2626; border-radius: 8px; padding: 12px 14px; margin-top: 14px; font-size: 12.5px; color: #7f1d1d; line-height: 1.5; }',
    '.kt-diag-ok { background: #ecfdf5; border: 1px solid #a7f3d0; border-left: 4px solid #059669; border-radius: 8px; padding: 12px 14px; margin-top: 14px; font-size: 12.5px; color: #065f46; line-height: 1.5; }',
    '</style>',
    '<div class="kt-grid">',
    '<div class="kt-card">',
    '<div class="kt-sec">1. Тип аппарата и среда</div>',
    '<div class="field"><label>Конструктивное исполнение</label><select id="kt-service">',
    '<option value="chiller" selected>Затопленный чиллер (без перелива)</option>',
    '<option value="reboiler">Котловой ребойлер (с переливной пластиной)</option>',
    '</select></div>',
    '<div class="field" style="margin-top:10px;"><label>Пресет среды кипения</label><select id="kt-fluid">',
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
    '<div class="field"><label>Диаметр корпуса D<sub>k</sub>, мм</label><input type="number" id="kt-dk" step="any" value="1450"></div>',
    '<div class="field"><label id="kt-hweir-lbl">Затопление пучка h<sub>sub</sub>, мм</label><input type="number" id="kt-hweir" step="any" value="75"></div>',
    '</div>',
    '<div class="field" style="margin-top:10px;"><label>Нижний зазор пучок–корпус c<sub>bot</sub>, мм</label><input type="number" id="kt-cbot" step="any" value="30"></div>',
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
  const serviceEl = document.getElementById('kt-service');
  const fluidEl = document.getElementById('kt-fluid');

  serviceEl.addEventListener('change', () => {
    const isReboiler = serviceEl.value === 'reboiler';
    document.getElementById('kt-hweir-lbl').innerHTML = isReboiler
      ? 'Превышение перелива h<sub>weir</sub>, мм'
      : 'Затопление пучка h<sub>sub</sub>, мм';
    const kEl = document.getElementById('kt-k');
    if (kEl.value !== '0.085') {
      kEl.value = isReboiler ? '0.045' : '0.035';
    }
    runKettleCalc();
  });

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
    const isReboiler = serviceEl.value === 'reboiler';
    const Q_kW = parseNum(document.getElementById('kt-q').value);
    const xin = Math.max(0, Math.min(95, parseNum(document.getElementById('kt-xin').value) || 0)) / 100;
    const rhol = parseNum(document.getElementById('kt-rhol').value);
    const rhov = parseNum(document.getElementById('kt-rhov').value);
    const hfg = parseNum(document.getElementById('kt-hfg').value);
    const K = parseNum(document.getElementById('kt-k').value);

    const Db = parseNum(document.getElementById('kt-db').value);
    const Leff = parseNum(document.getElementById('kt-leff').value);
    const Dk = parseNum(document.getElementById('kt-dk').value);
    const hWeir = parseNum(document.getElementById('kt-hweir').value) || 75;
    const cBot = parseNum(document.getElementById('kt-cbot').value) || 30;

    const nNoz = parseInt(document.getElementById('kt-nnoz').value, 10) || 1;
    const dNozV = parseNum(document.getElementById('kt-dnoz-v').value);
    const dNozL = parseNum(document.getElementById('kt-dnoz-l').value);

    if ([Q_kW, rhol, rhov, hfg, K, Db, Leff, Dk, dNozV, dNozL].some(x => !isFinite(x) || x <= 0)) {
      return alert('Проверьте, что все основные размеры, мощность и плотности > 0.');
    }
    if (rhol <= rhov) {
      return alert('Плотность жидкости ρl должна быть больше плотности пара ρv.');
    }

    const Vmax = K * Math.sqrt((rhol - rhov) / rhov);
    const mEvap = Q_kW / hfg;
    const mTotal = mEvap / (1 - xin);
    const mvTotal = mTotal * xin + mEvap;
    const Qv = mvTotal / rhov;

    const Wmin_mm = (Qv / (Vmax * Leff)) * 1000;
    const Hliq = cBot + Db + hWeir;

    if (Hliq >= Dk - 50) {
      return alert('Уровень жидкости H_liq (' + fmt(Hliq, 0) + ' мм) превышает диаметр корпуса D_k (' + fmt(Dk, 0) + ' мм)! Увеличьте D_k.');
    }

    const Wactual_mm = 2 * Math.sqrt(Hliq * (Dk - Hliq));
    const Hdome_mm = Dk - Hliq;
    const domeRatioPct = (Hdome_mm / Dk) * 100;
    const Vactual = Qv / ((Wactual_mm / 1000) * Leff);

    const Hdome_req = Math.max(350, Math.min(0.35 * Dk, 600));

    let Dk_rec = Math.ceil((Hliq + 350) / 50) * 50;
    while (true) {
      const hDomTest = Dk_rec - Hliq;
      const wTest = 2 * Math.sqrt(Hliq * hDomTest);
      const reqTest = Math.max(350, Math.min(0.35 * Dk_rec, 600));
      if (wTest >= Wmin_mm && hDomTest >= reqTest) break;
      Dk_rec += 50;
    }

    const Rk = (Dk / 1000) / 2;
    const hDomM = Hdome_mm / 1000;
    const theta = 2 * Math.acos(Math.max(-1, Math.min(1, (Rk - hDomM) / Rk)));
    const Adome = 0.5 * Rk * Rk * (theta - Math.sin(theta));
    const Vlong = (Qv / (2 * nNoz)) / Math.max(0.01, Adome);

    const Av = nNoz * (Math.PI * Math.pow(dNozV / 1000, 2) / 4);
    const VnozV = Qv / Av;
    const rhov2_V = rhov * VnozV * VnozV;

    const Al = Math.PI * Math.pow(dNozL / 1000, 2) / 4;
    const rhoIn = xin > 0 ? 1 / (xin / rhov + (1 - xin) / rhol) : rhol;
    const VnozL = (mTotal / rhoIn) / Al;
    const rhov2_L = rhoIn * VnozL * VnozL;

    const wOk = Wactual_mm >= Wmin_mm;
    const domeOk = Hdome_mm >= Hdome_req;
    const domeWarn = !domeOk && Hdome_mm >= 300;
    const longOk = Vlong <= 4.5;
    const nozVOk = rhov2_V <= 3700;
    const nozLOk = xin > 0 ? rhov2_L <= 1200 : rhov2_L <= 2500;

    const issues = [];
    if (!wOk) {
      issues.push('<b>1. Узкое зеркало испарения (W<sub>actual</sub> < W<sub>min</sub>):</b><br>• <i>Последствие:</i> скорость всплытия пара выше скорости осаждения капель — капельный унос жидкости в линию всасывания.<br>• <i>Как исправить:</i> увеличьте диаметр корпуса D<sub>k</sub> минимум до <b>' + Dk_rec + ' мм</b>, либо установите каплеотбойник (демистер, K = 0.085 м/с).');
    }
       if (!domeOk) {
      if (wOk) {
        issues.push(
          '<b>2. Малая высота купола при нормальной скорости пара (H<sub>dome</sub> = ' + fmt(Hdome_mm, 0) + ' мм < ' + fmt(Hdome_req, 0) + ' мм, но V<sub>act</sub> ≤ V<sub>max</sub>):</b><br>' +
          '• <i>Последствие:</i> гравитационная сепарация капель в норме, но вспененный слой при кипении (100–150 мм) может подсасываться в паровой патрубок.<br>' +
          '• <i>Как исправить без увеличения D<sub>k</sub>:</i> 1) снизьте затопление над пучком h<sub>sub</sub> до <b>35–50 мм</b> и нижний зазор c<sub>bot</sub> до <b>20–25 мм</b>; 2) установите локальный отбойник/каплеотбойник прямо под паровыми патрубками; 3) уберите 1–2 верхних центральных ряда труб в пучке — или увеличьте D<sub>k</sub> до <b>' + Dk_rec + ' мм</b>.'
        );
      } else {
        issues.push(
          '<b>2. Малая высота парового купола и высокая скорость пара (H<sub>dome</sub> = ' + fmt(Hdome_mm, 0) + ' мм < ' + fmt(Hdome_req, 0) + ' мм):</b><br>' +
          '• <i>Последствие:</i> вспененный двухфазный слой сужает ширину W в верхней части обечайки и вызывает захлёбывание патрубка.<br>' +
          '• <i>Как исправить:</i> увеличьте диаметр корпуса D<sub>k</sub> до <b>' + Dk_rec + ' мм</b>.'
        );
      }
    }

    if (!longOk) {
      issues.push('<b>3. Высокая продольная скорость в куполе (' + fmt(Vlong, 2) + ' м/с > 4.5 м/с):</b><br>• <i>Последствие:</i> горизонтальный поток пара срывает брызги с поверхности кипящей жидкости по пути к патрубку.<br>• <i>Как исправить:</i> добавьте дополнительный паровой патрубок (2 или 3 шт. равномерно по длине) или увеличьте D<sub>k</sub>.');
    }
    if (!nozVOk) {
      const dRecV = Math.ceil(Math.sqrt((4 * Qv) / (nNoz * Math.PI * Math.sqrt(3000 / rhov))) * 1000);
      issues.push('<b>4. Превышен импульс парового патрубка (ρ<sub>v</sub>v² = ' + fmt(rhov2_V, 0) + ' Па > 3700 Па):</b><br>• <i>Последствие:</i> повышенное гидравлическое сопротивление, шум, вибрация и подсос брызг из купола.<br>• <i>Как исправить:</i> увеличьте диаметр паровых патрубков минимум до <b>Ø ' + dRecV + ' мм</b> или увеличьте их количество.');
    }
    if (!nozLOk) {
      const limL = xin > 0 ? 1200 : 2500;
      const dRecL = Math.ceil(Math.sqrt((4 * (mTotal / rhoIn)) / (Math.PI * Math.sqrt(limL / rhoIn))) * 1000);
      issues.push('<b>5. Высокий импульс входного патрубка (ρv² = ' + fmt(rhov2_L, 0) + ' Па > ' + limL + ' Па):</b><br>• <i>Последствие:</i> эрозия и вибрация нижних рядов труб от струи жидкости / двухфазного потока.<br>• <i>Как исправить:</i> увеличьте диаметр входного патрубка минимум до <b>Ø ' + dRecL + ' мм</b> и установите отбойный щиток (impingement plate).');
    }
    const cx = 160, cy = 128, rPx = 92;
    const scale = (rPx * 2) / Dk;
    const rBundlePx = (Db / 2) * scale;
    const yBottomPx = cy + rPx;
    const yBundleCenterPx = yBottomPx - (cBot + Db / 2) * scale;
    const yLiqPx = yBottomPx - Hliq * scale;
    const halfChordPx = (Wactual_mm / 2) * scale;
    const leftLabel = isReboiler ? 'H_weir' : 'H_liq';

    const svgCross =
      '<svg width="395" height="255" viewBox="0 0 395 255" style="max-width:100%;height:auto;display:block;margin:0 auto;">' +
        '<defs><clipPath id="shell-clip"><circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '"/></clipPath></defs>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx + '" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>' +
        '<rect x="' + (cx - rPx) + '" y="' + yLiqPx + '" width="' + (rPx * 2) + '" height="' + (rPx * 2) + '" fill="#bae6fd" opacity="0.75" clip-path="url(#shell-clip)"/>' +
        '<line x1="' + (cx - halfChordPx) + '" y1="' + yLiqPx + '" x2="' + (cx + halfChordPx) + '" y2="' + yLiqPx + '" stroke="#0284c7" stroke-width="2.5"/>' +
        '<circle cx="' + cx + '" cy="' + yBundleCenterPx + '" r="' + rBundlePx + '" fill="#fed7aa" stroke="#c2410c" stroke-width="2" stroke-dasharray="4,2"/>' +
        '<text x="' + cx + '" y="' + (yBundleCenterPx + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Пучок D_b=' + fmt(Db, 0) + '</text>' +
        '<text x="' + cx + '" y="' + (yLiqPx - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">W = ' + fmt(Wactual_mm, 0) + ' мм</text>' +
        '<line x1="' + (cx - rPx - 12) + '" y1="' + yLiqPx + '" x2="' + (cx - rPx - 12) + '" y2="' + yBottomPx + '" stroke="#0284c7" stroke-width="2"/>' +
        '<line x1="' + (cx - rPx - 17) + '" y1="' + yLiqPx + '" x2="' + (cx - rPx - 7) + '" y2="' + yLiqPx + '" stroke="#0284c7" stroke-width="1.5"/>' +
        '<line x1="' + (cx - rPx - 17) + '" y1="' + yBottomPx + '" x2="' + (cx - rPx - 7) + '" y2="' + yBottomPx + '" stroke="#0284c7" stroke-width="1.5"/>' +
        '<text x="' + (cx - rPx - 20) + '" y="' + ((yLiqPx + yBottomPx) / 2 - 2) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#0369a1">' + leftLabel + '</text>' +
        '<text x="' + (cx - rPx - 20) + '" y="' + ((yLiqPx + yBottomPx) / 2 + 11) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#0369a1">' + fmt(Hliq, 0) + ' мм</text>' +
        '<line x1="' + (cx + rPx + 12) + '" y1="' + (cy - rPx) + '" x2="' + (cx + rPx + 12) + '" y2="' + yLiqPx + '" stroke="#10b981" stroke-width="2"/>' +
        '<line x1="' + (cx + rPx + 7) + '" y1="' + (cy - rPx) + '" x2="' + (cx + rPx + 17) + '" y2="' + (cy - rPx) + '" stroke="#10b981" stroke-width="1.5"/>' +
        '<line x1="' + (cx + rPx + 7) + '" y1="' + yLiqPx + '" x2="' + (cx + rPx + 17) + '" y2="' + yLiqPx + '" stroke="#10b981" stroke-width="1.5"/>' +
        '<text x="' + (cx + rPx + 20) + '" y="' + ((cy - rPx + yLiqPx) / 2 - 2) + '" font-size="10.5" font-weight="700" fill="#047857">H_dome</text>' +
        '<text x="' + (cx + rPx + 20) + '" y="' + ((cy - rPx + yLiqPx) / 2 + 11) + '" font-size="10.5" font-weight="700" fill="#047857">' + fmt(Hdome_mm, 0) + ' мм (' + fmt(domeRatioPct, 0) + '%)</text>' +
        '<text x="' + cx + '" y="' + (cy - rPx - 10) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Корпус D_k = ' + fmt(Dk, 0) + ' мм</text>' +
      '</svg>';

    const badge = (ok, warn = false) =>
      ok ? '<span class="b-pass">✅ Норма</span>' : warn ? '<span class="b-warn">⚠️ Внимание</span>' : '<span class="b-fail">❌ Превышение</span>';

    const serviceGuidance = isReboiler
      ? '<div>• Высота переливной пластины H<sub>weir</sub> (от низа корпуса): <b>' + fmt(Hliq, 0) + ' мм</b></div>' +
        '<div>• Запас длины обечайки за пучком: <b>+300…600 мм</b> (камера сбора и отвода кубового остатка за переливом).</div>'
      : '<div>• Рабочий уровень жидкости H<sub>liq</sub> (по датчику/поплавку): <b>' + fmt(Hliq, 0) + ' мм</b> (переливная пластина <b>не требуется</b>).</div>' +
        '<div>• Запас длины обечайки за U-гибами: <b>+100…200 мм</b> до днища; предусмотреть штуцер возврата масла вблизи зеркала.</div>';

    const diagHtml = issues.length > 0
      ? '<div class="kt-diag"><div style="font-weight:700;margin-bottom:6px;font-size:13.5px;">🚨 Обнаружены отклонения — последствия и способы устранения:</div>' + issues.join('<div style="margin-top:8px;"></div>') + '</div>'
      : '<div class="kt-diag-ok"><b>✅ Все геометрические и гидродинамические критерии выполнены!</b><br>Высота парового купола, ширина зеркала испарения и импульсы потока ρv² находятся в безопасных пределах TEMA / HTRI.</div>';
    document.getElementById('kt-results-area').innerHTML =
      '<div class="kt-kpis">' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Макс. скорость V<sub>max</sub></div><div class="kt-kpi-val c-ok">' + fmt(Vmax, 3) + ' м/с</div><div class="kt-kpi-sub">Факт V<sub>act</sub> = ' + fmt(Vactual, 3) + ' м/с</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Ширина зеркала W</div><div class="kt-kpi-val ' + (wOk ? 'c-ok' : 'c-bad') + '">' + fmt(Wactual_mm, 0) + ' мм</div><div class="kt-kpi-sub">Мин. W<sub>min</sub> = ' + fmt(Wmin_mm, 0) + ' мм</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Купол H<sub>dome</sub></div><div class="kt-kpi-val ' + (domeOk ? 'c-ok' : domeWarn ? 'c-warn' : 'c-bad') + '">' + fmt(Hdome_mm, 0) + ' мм</div><div class="kt-kpi-sub">' + fmt(domeRatioPct, 1) + '% D<sub>k</sub> (треб. ≥ ' + fmt(Hdome_req, 0) + ' мм)</div></div>' +
        '<div class="kt-kpi"><div class="kt-kpi-lbl">Расход пара m<sub>v</sub></div><div class="kt-kpi-val" style="color:#38bdf8;">' + fmt(mvTotal, 2) + ' кг/с</div><div class="kt-kpi-sub">Q<sub>v</sub> = ' + fmt(Qv * 3600, 0) + ' м³/ч</div></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:16px;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;">' +
        '<div>' + svgCross + '</div>' +
        '<div style="font-size:13px;line-height:1.55;color:#334155;">' +
          '<div style="font-weight:700;color:var(--primary);margin-bottom:6px;">Геометрическая сводка (Palen & Small / Saunders):</div>' +
          serviceGuidance +
          '<div>• Отношение диаметров D<sub>k</sub> / D<sub>b</sub>: <b>' + fmt(Dk / Db, 2) + '</b> (типовое 1.35–1.65)</div>' +
          '<div>• Мин. рекомендуемый D<sub>k</sub>: <b>' + fmt(Dk_rec, 0) + ' мм</b></div>' +
          '<div style="margin-top:8px;padding:8px;background:#fff;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;">' +
            (Leff > 4.5 && nNoz < 2 ? '⚠️ При длине пучка L > 4.5 м рекомендуется ставить <b>минимум 2 паровых патрубка</b> (на 1/4 и 3/4 длины).' : '✅ Конфигурация паровых патрубков (' + nNoz + ' шт.) соответствует длине пучка ' + fmt(Leff, 1) + ' м.') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="kt-sec">Чек-лист скоростей и импульса потока ρv² (TEMA / HTRI)</div>' +
      '<div style="overflow-x:auto;"><table class="kt-tbl"><thead><tr><th>Параметр / Зона</th><th>Расчёт</th><th>Допуск (TEMA / HTRI)</th><th>Статус</th></tr></thead><tbody>' +
        '<tr><td>Ширина сепарации W<sub>actual</sub></td><td><b>' + fmt(Wactual_mm, 0) + ' мм</b></td><td>≥ W<sub>min</sub> (' + fmt(Wmin_mm, 0) + ' мм)</td><td>' + badge(wOk) + '</td></tr>' +
        '<tr><td>Высота купола H<sub>dome</sub></td><td><b>' + fmt(Hdome_mm, 0) + ' мм (' + fmt(domeRatioPct, 1) + '%)</b></td><td>≥ 35% D<sub>k</sub> (до 600 мм) и ≥ 350 мм</td><td>' + badge(domeOk, domeWarn) + '</td></tr>' +
        '<tr><td>Продольная скорость в куполе</td><td><b>' + fmt(Vlong, 2) + ' м/с</b></td><td>≤ 3.5–4.5 м/с (без уноса)</td><td>' + badge(longOk, !longOk && Vlong <= 5.5) + '</td></tr>' +
        '<tr><td>Паровой патрубок (' + nNoz + ' шт.): ρ<sub>v</sub>v²</td><td><b>' + fmt(rhov2_V, 0) + ' Па</b> (' + fmt(VnozV, 1) + ' м/с)</td><td>≤ 2200–3700 Па (макс 5950)</td><td>' + badge(nozVOk, !nozVOk && rhov2_V <= 5950) + '</td></tr>' +
        '<tr><td>Входной патрубок (' + (xin > 0 ? '2-фазн.' : 'жидк.') + '): ρv²</td><td><b>' + fmt(rhov2_L, 0) + ' Па</b> (' + fmt(VnozL, 2) + ' м/с)</td><td>' + (xin > 0 ? '≤ 1200 Па (с отбойником)' : '≤ 1500–2500 Па') + '</td><td>' + badge(nozLOk, !nozLOk && rhov2_L <= 3500) + '</td></tr>' +
      '</tbody></table></div>' +
      diagHtml +
      '<details style="margin-top:16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;">' +
        '<summary style="font-weight:700;font-size:13px;color:var(--primary);cursor:pointer;">📚 Источники и стандарты (где подробнее прочитать про эти допуски)</summary>' +
        '<ul style="font-size:12.5px;color:#334155;line-height:1.55;margin-top:8px;padding-left:18px;">' +
          '<li><b>J.W. Palen & W.M. Small (1964)</b>, <i>"A New Way to Design Kettle and Internal Reboilers"</i>, Hydrocarbon Processing, Vol. 43, No. 11, pp. 199–208 — обоснование коэффициента K, высоты парового купола (35–40% D<sub>k</sub>) и поправки на вспенивание пучка.</li>' +
          '<li><b>E.A.D. Saunders (1988)</b>, <i>Heat Exchangers: Selection, Design and Construction</i>, Ch. 13 (Kettle & Thermosiphon Reboilers) — выбор K = 0.030–0.045 м/с, зазоры c<sub>bot</sub>, высота перелива h<sub>weir</sub> и соотношения D<sub>k</sub>/D<sub>b</sub>.</li>' +
          '<li><b>Standards of TEMA (10th Ed., параграф RGP-RCB-4.6)</b> — предельные значения импульса потока ρv² для входных (1500–3500 Па) и выходных паровых (до 5950 Па) патрубков и требования к отбойным щиткам.</li>' +
          '<li><b>M. Souders & G.G. Brown (1934)</b>, <i>Ind. Eng. Chem.</i>, 26(1), pp. 98–103 — вывод формулы гравитационного осаждения капель V<sub>max</sub> = K·√((ρ<sub>l</sub>−ρ<sub>v</sub>)/ρ<sub>v</sub>).</li>' +
        '</ul>' +
      '</details>';
  }

  runKettleCalc();
}
