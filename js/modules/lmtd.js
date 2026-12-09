import { renderLMTD as renderLmtdCalc } from './lmtd/lmtd_calc.js';
import { renderScaling } from './lmtd/scaling.js';
import { renderFouling } from './lmtd/fouling.js';
import { renderKettle } from './lmtd/kettle.js';
import { renderGpheRig } from './lmtd/gphe_rig.js';

const SUB_MODULES = [
  {
    id: 'lmtd_calc',
    title: 'Расчёт LMTD и кривых',
    icon: '📈',
    desc: 'Тепловой баланс, среднелогарифмический напор и графики температур',
    render: renderLmtdCalc,
  },
  {
    id: 'scaling',
    title: 'Масштабирование α и ΔP',
    icon: '⚖️',
    desc: 'Влияние вязкости μ, скорости v и угла шеврона β (HTRI) в %',
    render: renderScaling,
  },
  {
    id: 'fouling',
    title: 'Загрязнение и самоочистка',
    icon: '🧼',
    desc: 'Сдвиг τw, ловушка запаса и кривая Керна–Ситона (365 дн.)',
    render: renderFouling,
  },
  {
    id: 'kettle',
    title: 'Испаритель Kettle (W, V, H)',
    icon: '🫧',
    desc: 'Расчёт сепарации Саудерса–Брауна, диаметра корпуса Dk и ρv² патрубков',
    render: renderKettle,
  },
    {
    id: 'gphe_rig',
    title: 'Испытательный стенд ПТО',
    icon: '🧪',
    desc: 'Виртуальный стенд Барановского: термопары tст, поправка Михеева и вывод Nu, ξ',
    render: renderGpheRig,
  },

];



export function renderLMTD(root) {
  root.innerHTML = `
    <style>
      .submodules-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; max-width: 900px; margin: 0 auto 30px; }
      .submodule-card { background: var(--surface); border-radius: var(--radius); padding: 26px 20px 22px; text-align: center; cursor: pointer; border: 1px solid var(--border); box-shadow: var(--shadow); transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s; display: flex; flex-direction: column; align-items: center; user-select: none; }
      .submodule-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-hover); border-color: var(--accent); }
      .submodule-icon { font-size: 48px; line-height: 1; margin-bottom: 14px; }
      .submodule-name { font-size: 18px; font-weight: 600; color: var(--primary); margin-bottom: 8px; }
      .submodule-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.45; }
    </style>
    <div id="lmtd-hub-view">
      <div class="submodules-grid">
        ${SUB_MODULES.map(m => `
          <div class="submodule-card" data-sub="${m.id}" role="button" tabindex="0">
            <div class="submodule-icon">${m.icon}</div>
            <div class="submodule-name">${m.title}</div>
            <div class="submodule-desc">${m.desc}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div id="lmtd-sub-view" hidden>
      <button type="button" class="btn btn-secondary" id="btn-lmtd-back" style="margin-bottom: 16px;">← Назад к выбору расчёта ТО</button>
      <div id="lmtd-sub-root"></div>
    </div>
  `;

  const hubView = root.querySelector('#lmtd-hub-view');
  const subView = root.querySelector('#lmtd-sub-view');
  const subRoot = root.querySelector('#lmtd-sub-root');

  root.querySelectorAll('.submodule-card').forEach(card => {
    card.addEventListener('click', () => {
      const sub = SUB_MODULES.find(x => x.id === card.dataset.sub);
      if (!sub) return;
      hubView.hidden = true;
      subView.hidden = false;
      subRoot.innerHTML = '';
      sub.render(subRoot);
    });
  });

  root.querySelector('#btn-lmtd-back').addEventListener('click', () => {
    subView.hidden = true;
    hubView.hidden = false;
    subRoot.innerHTML = '';
  });
}
