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
        'Проверьте подключение к интернету (некоторые модули используют внешние библиотеки) или обновите страницу (Ctrl + Shift + R).' +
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
    render: lazyRender(() => import('./modules/hydraulics.js'), 'renderHydraulics'),
  },
  {
    id: 'lmtd',
    title: 'Теплообмен (LMTD)',
    icon: '🔥',
    desc: 'Среднелогарифмический температурный напор и расчёт поверхности',
    enabled: true,
    render: lazyRender(() => import('./modules/lmtd.js'), 'renderLMTD'),
  },
  {
    id: 'steam',
    title: 'Водяной пар (IF97)',
    icon: '♨️',
    desc: 'Свойства воды и водяного пара по стандарту IAPWS-IF97',
    enabled: true,
    render: lazyRender(() => import('./modules/steam.js'), 'renderSteam'),
  },
  {
    id: 'moist_air',
    title: 'Влажный воздух',
    icon: '🌬️',
    desc: 'Психрометрический расчёт, точка росы и энтальпия воздуха',
    enabled: true,
    render: lazyRender(() => import('./modules/moist_air.js'), 'renderMoistAir'),
  },
  {
    id: 'thermo',
    title: 'Термодинамика газов',
    icon: '⚗️',
    desc: 'Свойства газовых смесей, сжатие и теплоёмкость',
    enabled: true,
    render: lazyRender(() => import('./modules/thermo.js'), 'renderThermo'),
  },
  {
    id: 'corrosion',
    title: 'Коррозия',
    icon: '🛡️',
    desc: 'Стойкость сталей, алюминия, эластомеров и сероводород (NACE)',
    enabled: true,
    render: lazyRender(() => import('./modules/corrosion.js'), 'renderCorrosion'),
  },
  {
    id: 'converter',
    title: 'Конвертер величин',
    icon: '📐',
    desc: 'Перевод инженерных единиц давления, расхода, вязкости и энергии',
    enabled: true,
    render: lazyRender(() => import('./modules/converter.js'), 'renderConverter'),
  },
];

export function getModule(id) {
  return MODULES.find((m) => m.id === id);
}
