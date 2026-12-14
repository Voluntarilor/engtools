import { OUTOKUMPU_TABLES } from './data/outokumpu_tables.js';

const ALLOYS = [
  { key: 'cs',    label: 'Carbon steel',   group: 'cs',    title: 'Углеродистая сталь' },
  { key: 'm4000', label: 'Moda 410S/4000', group: 'moda',  title: 'Ферритная (EN 1.4000 / AISI 410S)' },
  { key: 'm4016', label: 'Moda 430/4016',  group: 'moda',  title: 'Ферритная (EN 1.4016 / AISI 430)' },
  { key: 'c304l', label: 'Core 304L/4307', group: 'core',  title: 'Аустенитная (EN 1.4307 / AISI 304L)' },
  { key: 's444',  label: 'Supra 444/4521', group: 'supra', title: 'Ферритная (EN 1.4521 / AISI 444)' },
  { key: 's316l', label: 'Supra 316L/4404',group: 'supra', title: 'Аустенитная (EN 1.4404 / AISI 316L)' },
  { key: 'u317l', label: 'Ultra 317L/4439',group: 'ultra', title: 'Аустенитная (EN 1.4438 / 1.4439 / AISI 317L)' },
  { key: 'u904l', label: 'Ultra 904L',     group: 'ultra', title: 'Супераустенитная (EN 1.4539 / AISI 904L)' },
  { key: 'u254',  label: 'Ultra 254 SMO',  group: 'ultra', title: 'Супераустенитная (EN 1.4547 / 6Mo)' },
  { key: 'u4565', label: 'Ultra 4565',     group: 'ultra', title: 'Супераустенитная (EN 1.4565)' },
  { key: 'u654',  label: 'Ultra 654 SMO',  group: 'ultra', title: 'Супераустенитная (EN 1.4652 / 7Mo)' },
  { key: 'f2101', label: 'Forta LDX 2101', group: 'forta', title: 'Экономнолегированная дуплексная (EN 1.4162)' },
  { key: 'f2304', label: 'Forta DX 2304',  group: 'forta', title: 'Дуплексная (EN 1.4362 / SAF 2304)' },
  { key: 'f2404', label: 'Forta LDX 2404', group: 'forta', title: 'Дуплексная (EN 1.4662)' },
  { key: 'f2205', label: 'Forta DX 2205',  group: 'forta', title: 'Дуплексная (EN 1.4462 / SAF 2205)' },
  { key: 'f2507', label: 'Forta SDX 2507', group: 'forta', title: 'Супердуплексная (EN 1.4410 / SAF 2507)' },
  { key: 'ti',    label: 'Ti',             group: 'ti',    title: 'Титан (Grade 1 / Grade 2)' }
];

function getRatingClass(val) {
  if (!val) return 'ok-rating-NA';
  const v = String(val).trim();
  if (v === '-' || v === 'p' || v === 's' || v === 'ps' || v === 'ig') return 'ok-rating-warn';
  if (v.includes('/')) {
    const parts = v.split('/');
    if (parts.includes('2')) return 'ok-rating-2';
    if (parts.includes('1')) return 'ok-rating-1';
    if (parts.includes('0')) return 'ok-rating-0';
  }
  const lead = v.charAt(0);
  if (lead === '0') return 'ok-rating-0';
  if (lead === '1') return 'ok-rating-1';
  if (lead === '2') return 'ok-rating-2';
  return 'ok-rating-NA';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const STYLES_HTML = [
  '<style>',
    '.info-details { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px; margin-bottom: 16px; cursor: pointer; }',
    '.info-summary { font-weight: 600; color: var(--primary); font-size: 15px; outline: none; }',
    '.info-list { margin: 12px 0 0 0; padding-left: 20px; font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }',
    '.quick-find { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; align-items: center; }',
    '.qf-btn { padding: 5px 11px; background: #fff; border: 1px solid var(--border); border-radius: 6px; font-size: 13px; cursor: pointer; font-weight: 600; color: var(--primary); transition: 0.15s; }',
    '.qf-btn:hover, .qf-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }',
    '.ok-controls { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }',
    '.ok-table-wrap { overflow-x: auto; overflow-y: auto; max-height: 70vh; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; box-shadow: var(--shadow); }',
    '.ok-table { width: 100%; border-collapse: collapse; font-size: 12.5px; white-space: nowrap; }',
    '.ok-table thead tr.group-row th { padding: 6px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; border: 1px solid rgba(255,255,255,0.25); position: sticky; top: 0; z-index: 4; color: #fff; }',
    '.grp-meta { background: #1e293b; } .grp-cs { background: #64748b; } .grp-moda { background: #3b82f6; } .grp-core { background: #0284c7; }',
    '.grp-supra { background: #1d4ed8; } .grp-ultra { background: #ea580c; } .grp-forta { background: #15803d; } .grp-ti { background: #475569; }',
    '.ok-table thead tr.col-row th { background-color: #334155; color: #ffffff; font-weight: 600; padding: 8px 6px; border: 1px solid #475569; text-align: center; position: sticky; top: 27px; z-index: 3; }',
    '.ok-table td { border: 1px solid #e2e8f0; padding: 6px 7px; text-align: center; }',
    '.ok-table tbody tr:nth-child(even) { background-color: #f8fafc; } .ok-table tbody tr:nth-child(odd) { background-color: #ffffff; }',
    '.ok-table tbody tr:hover { background-color: #e2e8f0; }',
    '.ok-table th.col-chem, .ok-table td.col-chem { position: sticky; left: 0; z-index: 2; text-align: left; font-weight: 600; color: var(--primary); background: inherit; border-right: 2px solid var(--border); max-width: 290px; white-space: normal; min-width: 210px; line-height: 1.3; }',
    '.ok-table thead tr.group-row th.col-chem { z-index: 5; background: #1e293b; color: #fff; }',
    '.ok-table thead tr.col-row th.col-chem { z-index: 5; background: #334155; color: #fff; }',
    '.ok-table td.col-conc { text-align: left; color: #0f172a; font-weight: 500; }',
    '.ok-table td.col-temp { color: #334155; font-weight: 600; }',
    '.note-badge { display: inline-block; margin-left: 5px; padding: 1px 5px; font-size: 11px; border-radius: 4px; background: #e0f2fe; color: #0369a1; cursor: help; font-weight: 700; }',
    '.ok-rating-0 { background: #dcfce7; color: #166534; font-weight: 700; } .ok-rating-1 { background: #fef9c3; color: #854d0e; font-weight: 700; }',
    '.ok-rating-2 { background: #fee2e2; color: #991b1b; font-weight: 700; } .ok-rating-warn { background: #ffedd5; color: #9a3412; font-weight: 700; }',
    '.ok-rating-NA { background: #f1f5f9; color: #94a3b8; }',
    '.ok-more-wrap { text-align: center; padding: 12px; background: #f8fafc; border: 1px solid var(--border); border-top: none; border-radius: 0 0 var(--radius) var(--radius); }',
    '.ok-more-btn { padding: 7px 16px; background: var(--primary); color: #fff; border: none; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }',
    '.ok-more-btn:hover { opacity: 0.9; }',
    '.legend-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }',
    '@media (max-width: 768px) { .legend-wrap { grid-template-columns: 1fr; } }',
    '.legend-box-container { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 15px; }',
    '.legend-title { font-weight: bold; margin-bottom: 10px; font-size: 14px; color: var(--primary); }',
    '.legend-grid { display: flex; flex-direction: column; gap: 8px; font-size: 13px; }',
    '.legend-item { display: flex; align-items: flex-start; gap: 8px; }',
    '.legend-color { width: 28px; height: 20px; border-radius: 4px; border: 1px solid #ccc; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: bold; font-size: 11px; }',
  '</style>'
].join('\n');
export function renderOutokumpu(container) {
  const alloyOptionsHtml = ALLOYS.map(function(a) {
    return '<option value="' + a.key + '">Где стойка: ' + a.label + ' (код 0)</option>';
  }).join('');

  const alloyHeadersHtml = ALLOYS.map(function(a) {
    return '<th title="' + a.title + '">' + a.label + '</th>';
  }).join('');

  container.innerHTML = [
    STYLES_HTML,
    '<details class="info-details">',
      '<summary class="info-summary">ℹ️ Outokumpu Corrosion Handbook (Справочник коррозионной стойкости сталей и титана)</summary>',
      '<ul class="info-list">',
        '<li><b>1. Источник данных:</b> Outokumpu Corrosion Handbook (11th Edition), полная таблица стойкости в химических средах (1 435 режимов).</li>',
        '<li><b>2. Обозначение BP:</b> Boiling Point — температура кипения раствора при атмосферном давлении.</li>',
        '<li><b>3. Примечания (ℹ️):</b> Наведите курсор на значок <b>ℹ️</b> рядом с названием среды, чтобы увидеть особые условия и предупреждения из справочника.</li>',
      '</ul>',
    '</details>',

    '<div class="quick-find">',
      '<span style="font-size: 13px; color: var(--text-muted); font-weight: 600;">Алфавит:</span>',
      '<button class="qf-btn active" data-range="all">Все</button>',
      '<button class="qf-btn" data-range="AC">A–C</button>',
      '<button class="qf-btn" data-range="DF">D–F</button>',
      '<button class="qf-btn" data-range="HL">H–L</button>',
      '<button class="qf-btn" data-range="MP">M–P</button>',
      '<button class="qf-btn" data-range="SZ">S–Z</button>',
    '</div>',

    '<div class="ok-controls">',
      '<div class="field" style="flex: 1; min-width: 230px; margin-bottom: 0;">',
        '<input type="text" id="ok-search" placeholder="Поиск по среде или формуле (например, Sulphuric, H2SO4, Chloride, NaOH)..." style="width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 6px;">',
      '</div>',
      '<div class="field" style="margin-bottom: 0;">',
        '<select id="ok-alloy-filter" style="padding: 10px; border: 1px solid var(--border); border-radius: 6px;">',
          '<option value="all">Все марки (рейтинг 0/1/2)</option>',
          alloyOptionsHtml,
        '</select>',
      '</div>',
      '<div id="ok-count" style="font-size: 13px; color: var(--text-muted); font-weight: 600;"></div>',
    '</div>',

    '<div class="ok-table-wrap" id="ok-table-wrap">',
      '<table class="ok-table">',
        '<thead>',
          '<tr class="group-row">',
            '<th class="col-chem grp-meta" rowspan="2">Химическая среда (формула)</th>',
            '<th class="grp-meta" rowspan="2">Конц.</th>',
            '<th class="grp-meta" rowspan="2">T, °C</th>',
            '<th class="grp-cs">CS</th>',
            '<th class="grp-moda" colspan="2">Moda range</th>',
            '<th class="grp-core">Core</th>',
            '<th class="grp-supra" colspan="2">Supra range</th>',
            '<th class="grp-ultra" colspan="5">Ultra range</th>',
            '<th class="grp-forta" colspan="5">Forta range (Duplex)</th>',
            '<th class="grp-ti">Ti</th>',
          '</tr>',
          '<tr class="col-row">',
            alloyHeadersHtml,
          '</tr>',
        '</thead>',
        '<tbody id="ok-tbody"></tbody>',
      '</table>',
    '</div>',

    '<div class="ok-more-wrap" id="ok-more-wrap" style="display:none;">',
      '<button class="ok-more-btn" id="ok-more-btn">Показать ещё</button>',
    '</div>',

    '<div class="legend-wrap">',
      '<div class="legend-box-container">',
        '<div class="legend-title">Коды коррозионной стойкости (Outokumpu)</div>',
        '<div class="legend-grid">',
          '<div class="legend-item"><div class="legend-color ok-rating-0">0</div> <div><b>Стойкий (Resistant).</b> Скорость общей коррозии &lt; 0.1 мм/год.</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-1">1</div> <div><b>Ограниченно стойкий (Moderately resistant).</b> Скорость коррозии 0.1–1.0 мм/год.</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-2">2</div> <div><b>Нестойкий (Not resistant).</b> Скорость коррозии &gt; 1.0 мм/год. Не применять.</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-NA">—</div> <div><b>Нет данных.</b> Испытания для данной комбинации не проводились.</div></div>',
        '</div>',
      '</div>',

      '<div class="legend-box-container">',
        '<div class="legend-title">Индексы локальной коррозии</div>',
        '<div class="legend-grid">',
          '<div class="legend-item"><div class="legend-color ok-rating-warn">p</div> <div><b>Pitting / Crevice corrosion.</b> Риск питтинговой или щелевой коррозии.</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-warn">s</div> <div><b>Stress corrosion cracking (SCC).</b> Риск коррозионного растрескивания под напряжением.</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-warn">ig</div> <div><b>Intergranular corrosion.</b> Риск межкристаллитной коррозии (требуются L-марки).</div></div>',
          '<div class="legend-item"><div class="legend-color ok-rating-1">0/1</div> <div><b>Пограничный режим.</b> Возможен переход от стойкого к ограниченно стойкому состоянию.</div></div>',
        '</div>',
      '</div>',
    '</div>'
  ].join('\n');
  const tbody = document.getElementById('ok-tbody');
  const searchInput = document.getElementById('ok-search');
  const alloyFilter = document.getElementById('ok-alloy-filter');
  const countEl = document.getElementById('ok-count');
  const moreWrap = document.getElementById('ok-more-wrap');
  const moreBtn = document.getElementById('ok-more-btn');
  const qfBtns = container.querySelectorAll('.qf-btn');

  const PAGE_SIZE = 150;
  let activeRange = 'all';
  let filteredRows = [];
  let visibleLimit = PAGE_SIZE;

  qfBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      qfBtns.forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeRange = btn.dataset.range;
      applyFilters();
    });
  });

  searchInput.addEventListener('input', applyFilters);
  alloyFilter.addEventListener('change', applyFilters);

  moreBtn.addEventListener('click', function() {
    visibleLimit += PAGE_SIZE;
    renderRows();
  });

  function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    const goodAlloy = alloyFilter.value;

    filteredRows = OUTOKUMPU_TABLES.filter(function(row) {
      const firstLetter = row.chem.charAt(0).toUpperCase();
      let matchRange = true;

      if (activeRange === 'AC') matchRange = (firstLetter >= 'A' && firstLetter <= 'C');
      else if (activeRange === 'DF') matchRange = (firstLetter >= 'D' && firstLetter <= 'F');
      else if (activeRange === 'HL') matchRange = (firstLetter >= 'H' && firstLetter <= 'L');
      else if (activeRange === 'MP') matchRange = (firstLetter >= 'M' && firstLetter <= 'P');
      else if (activeRange === 'SZ') matchRange = (firstLetter >= 'S' && firstLetter <= 'Z');

      const matchQuery = !query ||
        row.chem.toLowerCase().includes(query) ||
        (row.conc && row.conc.toLowerCase().includes(query)) ||
        (row.note && row.note.toLowerCase().includes(query));

      const matchAlloy = goodAlloy === 'all' ||
        (row[goodAlloy] && row[goodAlloy].trim().startsWith('0'));

      return matchRange && matchQuery && matchAlloy;
    });

    visibleLimit = PAGE_SIZE;
    renderRows();
  }

  function renderRows() {
    const total = filteredRows.length;
    const shown = Math.min(visibleLimit, total);
    countEl.textContent = 'Найдено: ' + total + ' (показано ' + shown + ')';

    if (total === 0) {
      tbody.innerHTML = '<tr><td colspan="' + (ALLOYS.length + 3) + '" style="padding:20px; text-align:center; color:var(--text-muted);">Ничего не найдено</td></tr>';
      moreWrap.style.display = 'none';
      return;
    }

    const slice = filteredRows.slice(0, shown);

    tbody.innerHTML = slice.map(function(row) {
      const noteHtml = row.note
        ? '<span class="note-badge" title="' + escapeHtml(row.note) + '">ℹ️</span>'
        : '';

      const cellsHtml = ALLOYS.map(function(a) {
        const val = row[a.key];
        const cls = getRatingClass(val);
        return '<td class="' + cls + '">' + (val ? escapeHtml(val) : '—') + '</td>';
      }).join('');

      return '<tr>' +
        '<td class="col-chem">' + escapeHtml(row.chem) + noteHtml + '</td>' +
        '<td class="col-conc">' + (row.conc ? escapeHtml(row.conc) : '—') + '</td>' +
        '<td class="col-temp">' + (row.temp ? escapeHtml(row.temp) : '—') + '</td>' +
        cellsHtml +
      '</tr>';
    }).join('');

    if (shown < total) {
      moreWrap.style.display = 'block';
      moreBtn.textContent = 'Показать ещё (' + (total - shown) + ' осталось)';
    } else {
      moreWrap.style.display = 'none';
    }
  }

  applyFilters();
}
