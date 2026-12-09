const FLOW_NODES = {
  water: {
    title: 'Шаг 1. Проверка наличия жидкой водной фазы (Wet Service)',
    ref: 'ISO 15156-1, п. 5 / ISO 15156-2, п. 6',
    check: 'Сравните минимальную температуру стенки T_мин (включая пуск, останов и захолаживание) с точкой росы воды T_росы. Учитывайте возможный унос капельной влаги.',
    trap: 'Считать среду «сухой» только по рабочей температуре. При пуске или останове на холодной стенке выпадает конденсат с высокой концентрацией H₂S — и происходит растрескивание (SSC).',
  },
  dry: {
    title: 'Выход: Сухой газ (Dry Service)',
    ref: 'ISO 15156-1, п. 5 (область применения)',
    check: 'Убедитесь, что при пуске/останове аппарат продувается сухим азотом (N₂) до полного удаления H₂S ниже точки росы.',
    trap: 'Отсутствие продувки N₂ при остановке влажного или неосушенного контура переводит аппарат в режим Wet Sour Service.',
  },
  h2s_thresh: {
    title: 'Шаг 2. Порог кислой среды по парциальному давлению p(H₂S)',
    ref: 'ISO 15156-2, п. 6 (p(H₂S) ≥ 0.3 кПа / 0.05 psia)',
    check: 'Рассчитайте p(H₂S) = P_абс × y(H₂S). Если p(H₂S) ≥ 0.3 кПа (300 Па) и есть жидкая вода — среда официально является кислой (Sour Service).',
    trap: 'Путать массовую долю H₂S с мольной (объёмной) или забывать, что при высоком давлении (например, 5–10 МПа) даже 50–100 ppmv H₂S превышают порог 0.3 кПа!',
  },
  non_sour: {
    title: 'Выход: Влажная, но не кислая среда (p(H₂S) < 0.3 кПа)',
    ref: 'ISO 15156-2, п. 6 (вне зоны обязательного SSC)',
    check: 'Оцените углекислотную (CO₂) коррозию, кислородную коррозию и хлоридный питтинг/КРН для нержавеющих сталей.',
    trap: 'Полностью игнорировать H₂S в высокопрочных сталях (> 35 HRC) или при наличии элементарной серы.',
  },
  cs_branch: {
    title: 'Ветвь A: Углеродистые и низколегированные стали (P265GH, P355NL2, 09Г2С)',
    ref: 'ISO 15156-2, п. 7–8, Рис. 1, Прил. A.2 и Прил. B',
    check: '1) По Рис. 1 (p(H₂S) vs pH) определите область тяжести SSC (Region 1, 2 или 3).\n2) Проверьте Прил. A.2: твёрдость ≤ 22 HRC (248 HV10), Ni < 1%, термообработка PWHT.\n3) Для листового проката (корпуса/днища) проверьте Прил. B: испытание на HIC по NACE TM0284.',
    trap: 'Заказать обычную листовую сталь P265GH или 09Г2С без требования HIC-tested (сверхнизкая сера S ≤ 0.002%) и без контроля твёрдости сварных швов ≤ 22 HRC.',
  },
  cra_316: {
    title: 'Ветвь B1: Аустенитные нержавеющие стали (AISI 316L / 316Ti / 10Х17Н13М2Т)',
    ref: 'ISO 15156-3, Прил. A, п. A.2, Табл. A.2',
    check: 'Проверьте 4 условия Табл. A.2: 1) p(H₂S) ≤ 100 кПа (15 psi); 2) T ≤ 60 °C; 3) состояние закалки на твёрдый раствор и твёрдость ≤ 22 HRC; 4) отсутствие элементарной серы S⁰ и низких pH с хлоридами.',
    trap: 'Применять 316L при T > 60 °C в присутствии хлоридов Cl⁻ > 50–100 ppm — возникает питтинг, который переходит в растрескивание.',
  },
  cra_duplex: {
    title: 'Ветвь B2: Дуплексные и супердуплексные стали (2205 / 2507)',
    ref: 'ISO 15156-3, Прил. A, п. A.7, Табл. A.24 и A.25',
    check: 'В первую очередь проверьте p(H₂S): по Табл. A.24 (2205) лимит ≤ 10 кПа (1.5 psi), по Табл. A.25 (2507) лимит ≤ 20 кПа (3.0 psi). Также проверьте баланс феррита (35–65%) и твёрдость (≤ 28 / 32 HRC).',
    trap: 'Выбрать дорогой Super Duplex 2507 из-за высокого PREN при p(H₂S) = 40–100 кПа: ферритная фаза охрупчивается водородом, и сталь не проходит по NACE!',
  },
  cra_ni: {
    title: 'Ветвь B3: Супераустенитные и никелевые сплавы (904L, 254 SMO, Alloy 825, C-276)',
    ref: 'ISO 15156-3, Прил. A, Табл. A.8, A.13 и A.14',
    check: 'Используются при одновременном высоком p(H₂S) > 20–100 кПа и высоких Cl⁻ / температурах. Проверьте состояние поставки (отожжённое / закалка), ≤ 35 HRC и наличие элементарной серы S⁰ (требует C-276 по Табл. A.14).',
    trap: 'Применять Alloy 825 (Табл. A.13) при наличии свободной серы S⁰ и высокой температуре вместо Hastelloy C-276.',
  },
};

export function renderNaceFlowchart(container, state) {
  const { isWet, isSour } = state;
  const activeIds = new Set(['water']);
  if (!isWet) {
    activeIds.add('dry');
  } else {
    activeIds.add('h2s_thresh');
    if (!isSour) {
      activeIds.add('non_sour');
    } else {
      activeIds.add('cs_branch');
      activeIds.add('cra_316');
      activeIds.add('cra_duplex');
      activeIds.add('cra_ni');
    }
  }

  const cls = (id, base) => base + (activeIds.has(id) ? ' nf-active' : ' nf-dim');
  const defaultNode = !isWet ? 'dry' : !isSour ? 'non_sour' : 'h2s_thresh';

  container.innerHTML = [
    '<style>',
    '.nf-wrap { background: #0f172a; color: #f8fafc; border-radius: 12px; padding: 18px; margin-top: 16px; border: 1px solid #1e293b; }',
    '.nf-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 8px; }',
    '.nf-title { font-size: 15px; font-weight: 700; color: #38bdf8; }',
    '.nf-sub { font-size: 12px; color: #94a3b8; }',
    '.nf-tree { display: flex; flex-direction: column; align-items: center; gap: 10px; }',
    '.nf-row { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; width: 100%; }',
    '.nf-node { background: #1e293b; border: 2px solid #334155; border-radius: 10px; padding: 10px 14px; cursor: pointer; transition: all 0.2s ease; max-width: 270px; flex: 1 1 200px; text-align: left; }',
    '.nf-node:hover { border-color: #38bdf8; transform: translateY(-2px); }',
    '.nf-active { border-color: #10b981; background: #064e3b; box-shadow: 0 0 14px rgba(16, 185, 129, 0.35); }',
    '.nf-active.nf-warn-node { border-color: #f43f5e; background: #4c0519; box-shadow: 0 0 14px rgba(244, 63, 94, 0.35); }',
    '.nf-dim { opacity: 0.55; }',
    '.nf-dim:hover { opacity: 1; }',
    '.nf-selected { outline: 3px solid #38bdf8; outline-offset: 2px; opacity: 1 !important; }',
    '.nf-n-step { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; font-weight: 700; }',
    '.nf-active .nf-n-step { color: #a7f3d0; }',
    '.nf-active.nf-warn-node .nf-n-step { color: #fecdd3; }',
    '.nf-n-name { font-size: 13px; font-weight: 700; color: #fff; margin: 3px 0; }',
    '.nf-n-ref { font-size: 11px; color: #7dd3fc; font-family: monospace; }',
    '.nf-arrow { color: #64748b; font-size: 13px; font-weight: 700; text-align: center; }',
    '.nf-inspector { background: #1e293b; border: 1px solid #38bdf8; border-radius: 10px; padding: 14px 16px; margin-top: 16px; font-size: 13px; line-height: 1.55; }',
    '.nf-ins-title { font-size: 14.5px; font-weight: 700; color: #38bdf8; margin-bottom: 4px; }',
    '.nf-ins-ref { display: inline-block; background: #0f172a; color: #34d399; padding: 2px 8px; border-radius: 4px; font-family: monospace; font-size: 12px; margin-bottom: 8px; }',
    '</style>',
    '<div class="nf-wrap">',
      '<div class="nf-hdr">',
        '<div><div class="nf-title">🧭 Интерактивный алгоритм проверки по NACE MR0175 / ISO 15156</div><div class="nf-sub">Зелёным/красным подсвечен ваш текущий расчётный путь. Нажмите на любой блок, чтобы узнать, куда смотреть в стандарте.</div></div>',
      '</div>',
      '<div class="nf-tree">',
        '<div class="nf-row">',
          '<div class="' + cls('water', 'nf-node') + '" data-nid="water"><div class="nf-n-step">Шаг 1 • Водная фаза</div><div class="nf-n-name">Есть ли жидкая вода? (T_мин ≤ T_росы)</div><div class="nf-n-ref">ISO 15156-1, п. 5</div></div>',
        '</div>',
        '<div class="nf-arrow">↙ Нет (Сухо) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘ Да (Влажно)</div>',
        '<div class="nf-row">',
          '<div class="' + cls('dry', 'nf-node') + '" data-nid="dry"><div class="nf-n-step">Выход • Сухой газ</div><div class="nf-n-name">Вне области NACE (продувка N₂ при останове)</div><div class="nf-n-ref">ISO 15156-1, п. 5</div></div>',
          '<div class="' + cls('h2s_thresh', 'nf-node nf-warn-node') + '" data-nid="h2s_thresh"><div class="nf-n-step">Шаг 2 • Порог H₂S</div><div class="nf-n-name">Парц. давление p(H₂S) ≥ 0.3 кПа (0.05 psi)?</div><div class="nf-n-ref">ISO 15156-2, п. 6</div></div>',
        '</div>',
        '<div class="nf-arrow">↙ Нет (&lt; 0.3 кПа) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘ Да (Кислая среда — Sour Service)</div>',
        '<div class="nf-row">',
          '<div class="' + cls('non_sour', 'nf-node') + '" data-nid="non_sour"><div class="nf-n-step">Выход • Не кислая</div><div class="nf-n-name">Контроль CO₂ и хлоридного питтинга</div><div class="nf-n-ref">ISO 15156-2, п. 6</div></div>',
          '<div class="' + cls('cs_branch', 'nf-node nf-warn-node') + '" data-nid="cs_branch"><div class="nf-n-step">Ветвь A • Углеродистые</div><div class="nf-n-name">P265GH / P355NL2 / 09Г2С (≤22 HRC, HIC)</div><div class="nf-n-ref">ISO 15156-2, Рис. 1, Прил. A.2, B</div></div>',
        '</div>',
        '<div class="nf-arrow">⬇ Ветвь B • Коррозионно-стойкие сплавы (ISO 15156-3, Прил. A)</div>',
        '<div class="nf-row">',
          '<div class="' + cls('cra_316', 'nf-node nf-warn-node') + '" data-nid="cra_316"><div class="nf-n-step">B1 • Аустенитные</div><div class="nf-n-name">AISI 316L / 316Ti (pH₂S ≤ 100 кПа, T ≤ 60°C)</div><div class="nf-n-ref">ISO 15156-3, Табл. A.2</div></div>',
          '<div class="' + cls('cra_duplex', 'nf-node nf-warn-node') + '" data-nid="cra_duplex"><div class="nf-n-step">B2 • Дуплексные</div><div class="nf-n-name">Duplex 2205 / 2507 (лимит pH₂S ≤ 10–20 кПа!)</div><div class="nf-n-ref">ISO 15156-3, Табл. A.24 / A.25</div></div>',
          '<div class="' + cls('cra_ni', 'nf-node nf-warn-node') + '" data-nid="cra_ni"><div class="nf-n-step">B3 • Высоколегир. / Ni</div><div class="nf-n-name">904L / 254 SMO / Alloy 825 / C-276</div><div class="nf-n-ref">ISO 15156-3, Табл. A.8, A.13, A.14</div></div>',
        '</div>',
      '</div>',
      '<div class="nf-inspector" id="nf-inspector-box"></div>',
    '</div>',
  ].join('');

  function selectNode(id) {
    const info = FLOW_NODES[id];
    if (!info) return;
    container.querySelectorAll('.nf-node').forEach(el => el.classList.remove('nf-selected'));
    const activeEl = container.querySelector('[data-nid="' + id + '"]');
    if (activeEl) activeEl.classList.add('nf-selected');

    document.getElementById('nf-inspector-box').innerHTML =
      '<div class="nf-ins-title">' + info.title + '</div>' +
      '<div class="nf-ins-ref">📖 Куда смотреть: ' + info.ref + '</div>' +
      '<div style="color:#e2e8f0;margin-bottom:6px;"><b>✅ Что проверять в первую очередь:</b> ' + info.check.replace(/\n/g, '<br>') + '</div>' +
      '<div style="color:#fda4af;"><b>⚠️ Типичная ошибка:</b> ' + info.trap + '</div>';
  }

  container.querySelectorAll('.nf-node').forEach(node => {
    node.addEventListener('click', () => selectNode(node.dataset.nid));
  });

  selectNode(defaultNode);
}
