// Автоматическое обновление версии при каждом открытии (защита от старого кэша на смартфоне)
const APP_VER = Date.now();

function lazyRender(importer, exportName) {
  return async (root) => {
    root.innerHTML = '<div style="padding:20px;color:#64748b;text-align:center;">Загрузка модуля...</div>';
    try {
      const mod = await importer();
      mod[exportName](root);
    } catch (err) {
      console.error('Ошибка загрузки модуля:', err);
      root.innerHTML =
        '<div style="padding:18px;background:#fee2e2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;line-height:1.5;">' +
        '<b>⚠️ Не удалось загрузить модуль.</b><br>' +
        'Проверьте подключение к интернету (некоторые модули используют внешние библиотеки) или обновите страницу.' +
        '</div>';
    }
  };
}

export const MODULES = [
  {
    id: 'hydraulics',
    title: 'Гидравлика',
    icon: '💧',
    desc: 'Потери давления в трубах, число Рейнольдса и скорость потока',
    enabled: true,
    render: lazyRender(() => import(`./modules/hydraulics.js?v=${APP_VER}`), 'renderHydraulics'),
  },
  {
    id: 'lmtd',
    title: 'Теплообмен (LMTD)',
    icon: '🔥',
    desc: 'Среднелогарифмический температурный напор, масштабирование и загрязнение',
    enabled: true,
    render: lazyRender(() => import(`./modules/lmtd.js?v=${APP_VER}`), 'renderLMTD'),
  },
  {
    id: 'steam',
    title: 'Водяной пар (IF97)',
    icon: '♨️',
    desc: 'Свойства воды и водяного пара по стандарту IAPWS-IF97',
    enabled: true,
    render: lazyRender(() => import(`./modules/steam.js?v=${APP_VER}`), 'renderSteam'),
  },
  {
    id: 'moist_air',
    title: 'Влажный воздух',
    icon: '🌬️',
    desc: 'Психрометрический расчёт, точка росы и энтальпия воздуха',
    enabled: true,
    render: lazyRender(() => import(`./modules/moist_air.js?v=${APP_VER}`), 'renderMoistAir'),
  },
  {
    id: 'thermo',
    title: 'Термодинамика газов',
    icon: '⚗️',
    desc: 'Свойства газовых смесей, сжатие и теплоёмкость',
    enabled: true,
    render: lazyRender(() => import(`./modules/thermo.js?v=${APP_VER}`), 'renderThermo'),
  },
  {
    id: 'corrosion',
    title: 'Коррозия',
    icon: '🛡️',
    desc: 'Стойкость сталей, алюминия, эластомеров и сероводород (NACE)',
    enabled: true,
    render: lazyRender(() => import(`./modules/corrosion.js?v=${APP_VER}`), 'renderCorrosion'),
  },
  {
    id: 'converter',
    title: 'Конвертер величин',
    icon: '📐',
    desc: 'Перевод инженерных единиц давления, расхода, вязкости и энергии',
    enabled: true,
    render: lazyRender(() => import(`./modules/converter.js?v=${APP_VER}`), 'renderConverter'),
  },
];

export function getModule(id) {
  return MODULES.find((m) => m.id === id);
}
