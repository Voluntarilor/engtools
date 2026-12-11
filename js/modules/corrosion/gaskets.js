import { ALFALAVAL_GASKETS } from './data/alfalaval_gaskets.js';

export function renderGaskets(container) {
  container.innerHTML = `
    <style>
      .info-details { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px; margin-bottom: 20px; cursor: pointer; }
      .info-summary { font-weight: 600; color: var(--primary); font-size: 15px; outline: none; }
      .info-list { margin: 15px 0 0 0; padding-left: 20px; font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }

      .quick-find { display: flex; gap: 8px; margin-bottom: 15px; flex-wrap: wrap; align-items: center; }
      .qf-btn { padding: 6px 12px; background: #fff; border: 1px solid var(--border); border-radius: 6px; font-size: 13px; cursor: pointer; font-weight: 600; color: var(--primary); transition: 0.2s; }
      .qf-btn:hover, .qf-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }

      .gasket-table-wrap { overflow-x: auto; overflow-y: auto; max-height: 70vh; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; box-shadow: var(--shadow); margin-top: 15px; }
      .nice-table { width: 100%; border-collapse: collapse; font-size: 13px; cursor: default; white-space: nowrap; }
      .nice-table th { background-color: #334155; color: #ffffff; font-weight: 600; padding: 10px 8px; border: 1px solid #475569; text-align: center; position: sticky; top: 0; z-index: 3; }
      .nice-table td { border: 1px solid #e2e8f0; padding: 8px; text-align: center; }
      .nice-table tbody tr:nth-child(even) { background-color: #f8fafc; }
      .nice-table tbody tr:nth-child(odd) { background-color: #ffffff; }
      .nice-table tbody tr:hover { background-color: #e2e8f0; }

      .nice-table th:first-child, .nice-table td:first-child { position: sticky; left: 0; z-index: 2; text-align: left; font-weight: 600; color: var(--primary); background: inherit; border-right: 2px solid var(--border); }
      .nice-table th:first-child { z-index: 4; background-color: #334155; color: #ffffff; }
      .nice-table td:nth-child(2) { text-align: left; font-weight: 500; color: #0f172a; background: #f8fafc; }

      .rating-1 { background: #dcfce7; color: #166534; font-weight: bold; }
      .rating-2 { background: #fef9c3; color: #854d0e; font-weight: bold; }
      .rating-3 { background: #ffedd5; color: #9a3412; font-weight: bold; }
      .rating-4 { background: #fee2e2; color: #991b1b; font-weight: bold; }
      .rating-NA { background: #f1f5f9; color: #64748b; font-weight: bold; }

      .legend-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
      @media (max-width: 768px) { .legend-wrap { grid-template-columns: 1fr; } }
      .legend-box-container { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 15px; }
      .legend-title { font-weight: bold; margin-bottom: 10px; font-size: 14px; color: var(--primary); }
      .legend-grid { display: flex; flex-direction: column; gap: 8px; font-size: 13px; }
      .legend-item { display: flex; align-items: flex-start; gap: 8px; }
      .legend-color { width: 20px; height: 20px; border-radius: 4px; border: 1px solid #ccc; flex-shrink: 0; display: flex; justify-content: center; align-items: center; font-weight: bold; font-size: 11px; }

      .elastomer-list { display: grid; grid-template-columns: 80px 1fr; gap: 8px; font-size: 13px; }
      .elastomer-list strong { color: var(--primary); }
    </style>

    <details class="info-details">
      <summary class="info-summary">ℹ️ Alfa Laval Material Selection Guide (Справочник подбора уплотнений ПТО)</summary>
      <ul class="info-list">
        <li><b>1. Источник данных:</b> Руководство по выбору материалов уплотнений пластинчатых теплообменников Alfa Laval.</li>
        <li><b>2. Рекомендуемый выбор (Recommended):</b> Указывает оптимальный эластомер и предельную рабочую температуру для данной среды.</li>
        <li><b>3. Условия эксплуатации:</b> При наличии примесей, абразива или нестандартных концентраций необходима дополнительная проверка.</li>
      </ul>
    </details>

    <div class="quick-find">
      <span style="font-size: 13px; color: var(--text-muted); font-weight: 600;">Быстрый фильтр:</span>
      <button class="qf-btn active" data-range="all">Все</button>
      <button class="qf-btn" data-range="AD">A–D</button>
      <button class="qf-btn" data-range="EM">E–M</button>
      <button class="qf-btn" data-range="NQ">N–Q</button>
      <button class="qf-btn" data-range="RT">R–T</button>
      <button class="qf-btn" data-range="UZ">U–Z</button>
    </div>

    <div class="corr-controls" style="margin-bottom: 10px;">
      <div class="field" style="flex: 1; min-width: 220px; margin-bottom: 0;">
        <input type="text" id="gk-search" placeholder="Поиск по веществу или рекомендуемому материалу (например, Acetic, FKMG)..." style="width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 6px;">
      </div>
      <div id="gk-count" style="font-size: 13px; color: var(--text-muted); font-weight: 600;"></div>
    </div>

    <div class="gasket-table-wrap">
      <table class="nice-table">
        <thead>
          <tr>
            <th>Химическое вещество</th>
            <th>Рекомендуется (Rec.)</th>
            <th>EPDM</th>
            <th>EPDM-AL</th>
            <th>CR</th>
            <th>NBR</th>
            <th>HNBR</th>
            <th>HNBR-AL</th>
            <th>FKM-T</th>
            <th>FKM-G</th>
            <th>FKM-S</th>
            <th>HS-A</th>
          </tr>
        </thead>
        <tbody id="gk-tbody"></tbody>
      </table>
    </div>

    <div class="legend-wrap">
      <div class="legend-box-container">
        <div class="legend-title">Система оценки (Alfa Laval Rating)</div>
        <div class="legend-grid">
          <div class="legend-item"><div class="legend-color rating-1">1</div> <div><b>Suitable (Подходит).</b> Минимальное воздействие или его отсутствие. Отличная стойкость.</div></div>
          <div class="legend-item"><div class="legend-color rating-2">2</div> <div><b>Minor effect (Незначительное воздействие).</b> Небольшое набухание или изменение свойств, допустимо.</div></div>
          <div class="legend-item"><div class="legend-color rating-3">3</div> <div><b>Moderate effect (Умеренное воздействие).</b> Ограниченная применимость, зависит от температуры и условий.</div></div>
          <div class="legend-item"><div class="legend-color rating-4">4</div> <div><b>Severe effect (Не применять).</b> Сильное разрушение/набухание, материал непригоден.</div></div>
          <div class="legend-item"><div class="legend-color rating-NA">—</div> <div><b>No data (Нет данных).</b> Испытания не проводились.</div></div>
        </div>
      </div>

      <div class="legend-box-container">
        <div class="legend-title">Марки материалов уплотнений Alfa Laval</div>
        <div class="elastomer-list">
          <strong>EPDM / -AL</strong><span>Этилен-пропиленовый каучук (стандартный и спец. компаунд Alfa Laval)</span>
          <strong>NBR</strong><span>Нитрил-бутадиеновый каучук (маслобензостойкий)</span>
          <strong>HNBR / -AL</strong><span>Гидрированный нитрильный каучук (повышенная термостойкость)</span>
          <strong>FKM-T / G / S</strong><span>Фторкаучуки (Viton) различных марок для кислот, масел и высоких температур</span>
          <strong>CR</strong><span>Хлоропреновый каучук (Neoprene)</span>
          <strong>HS-A</strong><span>Специальный высокостойкий компаунд Alfa Laval</span>
        </div>
      </div>
    </div>
  `;

  const tbody = document.getElementById('gk-tbody');
  const searchInput = document.getElementById('gk-search');
  const countEl = document.getElementById('gk-count');
  const qfBtns = container.querySelectorAll('.qf-btn');

  let activeRange = 'all';

  qfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      qfBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeRange = btn.dataset.range;
      renderTable();
    });
  });

  searchInput.addEventListener('input', renderTable);

  function renderTable() {
    const query = searchInput.value.toLowerCase().trim();

    const filtered = ALFALAVAL_GASKETS.filter(item => {
      const firstLetter = item.chem.charAt(0).toUpperCase();
      let matchRange = true;

      if (activeRange === 'AD') matchRange = (firstLetter >= 'A' && firstLetter <= 'D');
      else if (activeRange === 'EM') matchRange = (firstLetter >= 'E' && firstLetter <= 'M');
      else if (activeRange === 'NQ') matchRange = (firstLetter >= 'N' && firstLetter <= 'Q');
      else if (activeRange === 'RT') matchRange = (firstLetter >= 'R' && firstLetter <= 'T');
      else if (activeRange === 'UZ') matchRange = (firstLetter >= 'U' && firstLetter <= 'Z');

      const matchQuery = !query ||
        item.chem.toLowerCase().includes(query) ||
        (item.rec && item.rec.toLowerCase().includes(query));

      return matchRange && matchQuery;
    });

    countEl.textContent = `Найдено: ${filtered.length} из ${ALFALAVAL_GASKETS.length}`;

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="12" style="padding: 20px; text-align: center; color: var(--text-muted);">Ничего не найдено</td></tr>`;
      return;
    }

    const cell = (val) => {
      if (!val) return `<td class="rating-NA">—</td>`;
      return `<td class="rating-${val}">${val}</td>`;
    };

    tbody.innerHTML = filtered.map(item => `
      <tr>
        <td>${item.chem}</td>
        <td>${item.rec || '—'}</td>
        ${cell(item.epdm)}
        ${cell(item.epdm_al)}
        ${cell(item.cr)}
        ${cell(item.nbr)}
        ${cell(item.hnbr)}
        ${cell(item.hnbr_al)}
        ${cell(item.fkm_t)}
        ${cell(item.fkm_g)}
        ${cell(item.fkm_s)}
        ${cell(item.hs_a)}
      </tr>
    `).join('');
  }

  renderTable();
}
