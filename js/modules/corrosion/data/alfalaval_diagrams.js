export const ALFALAVAL_DIAGRAMS = [
  {
    id: "al_sulphuric_acid",
    source: "Alfa Laval",
    title: "Sulphuric acid — Alloys 316, 2205, 904L, 254, C-276, C-2000, G-30, D-205, Ti1, PdTi11",
    titleRu: "Серная кислота (Alfa Laval) — Стали, Hastelloy C-276/C-2000/G-30, D-205, Ti1, PdTi11",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 200, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval Rev. 2) в серной кислоте для сталей, никелевых сплавов (C-276, C-2000, G-30, D-205) и титана (Ti1, PdTi11).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 115 },
      { c: 50, t: 124 }, { c: 60, t: 138 }, { c: 70, t: 160 }, { c: 80, t: 200 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 75 }, { c: 5, t: 28 }, { c: 10, t: 5 }, { c: 20, t: 0 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 78 }, { c: 5, t: 60 }, { c: 10, t: 50 }, { c: 20, t: 37 }, { c: 30, t: 5 },
          { c: 80, t: 8 }, { c: 90, t: 30 }, { c: 98, t: 52 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 90 }, { c: 10, t: 80 }, { c: 20, t: 60 }, { c: 30, t: 33 }, { c: 40, t: 18 }, { c: 50, t: 10 }
        ]
      },
      {
        name: "PdTi11 (Ti-Pd Gr. 11)",
        color: "#818cf8",
        points: [
          { c: 1, t: 94 }, { c: 5, t: 95 }, { c: 10, t: 82 }, { c: 20, t: 45 }, { c: 30, t: 28 }, { c: 40, t: 10 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 1, t: 102 }, { c: 5, t: 92 }, { c: 10, t: 81 }, { c: 20, t: 70 }, { c: 30, t: 58 },
          { c: 40, t: 42 }, { c: 50, t: 33 }, { c: 60, t: 28 }, { c: 70, t: 23 }, { c: 80, t: 21 },
          { c: 90, t: 20 }, { c: 95, t: 25 }
        ]
      },
      {
        name: "Alloy 904L",
        color: "#06b6d4",
        points: [
          { c: 1, t: 96 }, { c: 10, t: 80 }, { c: 20, t: 70 }, { c: 30, t: 61 }, { c: 40, t: 52 },
          { c: 50, t: 46 }, { c: 60, t: 39 }, { c: 70, t: 36 }, { c: 80, t: 36 }, { c: 90, t: 37 }, { c: 98, t: 42 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 1, t: 105 }, { c: 10, t: 85 }, { c: 20, t: 80 }, { c: 30, t: 78 }, { c: 40, t: 74 },
          { c: 50, t: 60 }, { c: 60, t: 58 }, { c: 70, t: 58 }, { c: 80, t: 58 }, { c: 90, t: 72 },
          { c: 95, t: 85 }, { c: 98, t: 95 }
        ]
      },
      {
        name: "Alloy D-205",
        color: "#ec4899",
        points: [
          { c: 1, t: 105 }, { c: 10, t: 83 }, { c: 20, t: 75 }, { c: 30, t: 63 }, { c: 40, t: 49 },
          { c: 50, t: 60 }, { c: 60, t: 68 }, { c: 70, t: 66 }, { c: 80, t: 60 }, { c: 90, t: 70 },
          { c: 95, t: 109 }, { c: 98, t: 158 }, { c: 99, t: 170 }
        ]
      },
      {
        name: "Alloy G-30",
        color: "#9333ea",
        points: [
          { c: 1, t: 100 }, { c: 10, t: 98 }, { c: 20, t: 84 }, { c: 30, t: 82 }, { c: 40, t: 81 },
          { c: 50, t: 70 }, { c: 60, t: 69 }, { c: 70, t: 68 }, { c: 80, t: 44 }, { c: 90, t: 41 }, { c: 95, t: 41 }
        ]
      },
      {
        name: "Alloy C-2000 (Hastelloy C-2000)",
        color: "#1e3a8a",
        points: [
          { c: 1, t: 105 }, { c: 10, t: 103 }, { c: 20, t: 101 }, { c: 30, t: 99 }, { c: 40, t: 94 },
          { c: 50, t: 90 }, { c: 60, t: 87 }, { c: 70, t: 82 }, { c: 80, t: 65 }, { c: 90, t: 80 }, { c: 98, t: 91 }
        ]
      }
    ]
  },
  {
    id: "al_hydrochloric_acid",
    source: "Alfa Laval",
    title: "Hydrochloric acid — Alloy 254, C-276, C-2000, G-30, Ti1, PdTi11",
    titleRu: "Соляная кислота (Alfa Laval) — Alloy 254, C-276, C-2000, G-30, Ti1, PdTi11",
    medium: "HCl",
    chartType: "isocorrosion",
    xLabel: "HCl, масс. %",
    xMin: 0, xMax: 40, xStep: 5,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 120, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в соляной кислоте (0–40%). Стали Alloy 316 и 2205 не рекомендуются.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 5, t: 102 }, { c: 10, t: 105 }, { c: 15, t: 109 }, { c: 20, t: 110 },
      { c: 25, t: 103 }, { c: 30, t: 92 }, { c: 35, t: 70 }, { c: 40, t: 45 }
    ],
    curves: [
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 0, t: 100 }, { c: 1, t: 70 }, { c: 2, t: 50 }, { c: 5, t: 10 }
        ]
      },
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 90 }, { c: 2, t: 70 }, { c: 5, t: 40 }, { c: 10, t: 0 }
        ]
      },
      {
        name: "Alloy G-30",
        color: "#9333ea",
        points: [
          { c: 1, t: 100 }, { c: 2, t: 70 }, { c: 5, t: 30 }, { c: 10, t: 18 }, { c: 15, t: 19 },
          { c: 20, t: 21 }, { c: 30, t: 24 }, { c: 40, t: 28 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#eab308",
        points: [
          { c: 1, t: 100 }, { c: 2, t: 80 }, { c: 5, t: 55 }, { c: 10, t: 35 }, { c: 15, t: 26 },
          { c: 20, t: 27 }, { c: 30, t: 38 }
        ]
      },
      {
        name: "Alloy C-2000 (Hastelloy C-2000)",
        color: "#1e3a8a",
        points: [
          { c: 1, t: 100 }, { c: 2, t: 100 }, { c: 5, t: 88 }, { c: 10, t: 48 }, { c: 15, t: 35 }, { c: 20, t: 30 }
        ]
      },
      {
        name: "PdTi11 (Ti-Pd Gr. 11)",
        color: "#818cf8",
        points: [
          { c: 1, t: 100 }, { c: 5, t: 100 }, { c: 10, t: 86 }, { c: 15, t: 68 }, { c: 20, t: 53 }, { c: 30, t: 10 }
        ]
      }
    ]
  },
  {
    id: "al_hydrofluoric_acid",
    source: "Alfa Laval",
    title: "Hydrofluoric acid — Alloy 254, C-276, C-2000",
    titleRu: "Плавиковая кислота (Alfa Laval) — Alloy 254, C-276, C-2000",
    medium: "HF",
    chartType: "isocorrosion",
    xLabel: "HF, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 150, yStep: 25,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в плавиковой кислоте. Стали Alloy 316, 2205 и Ti1 не рекомендуются.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 108 }, { c: 20, t: 114 }, { c: 30, t: 118 }, { c: 40, t: 118 },
      { c: 50, t: 110 }, { c: 60, t: 90 }, { c: 70, t: 70 }, { c: 80, t: 53 }, { c: 90, t: 36 }, { c: 100, t: 20 }
    ],
    curves: [
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 0.5, t: 48 }, { c: 1, t: 35 }, { c: 5, t: 0 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#eab308",
        points: [
          { c: 0.5, t: 92 }, { c: 1, t: 48 }, { c: 5, t: 35 }, { c: 10, t: 29 }, { c: 20, t: 26 },
          { c: 30, t: 25 }, { c: 40, t: 23 }, { c: 50, t: 23 }, { c: 60, t: 23 }
        ]
      },
      {
        name: "Alloy C-2000 (Hastelloy C-2000)",
        color: "#1e3a8a",
        points: [
          { c: 1, t: 67 }, { c: 5, t: 47 }, { c: 10, t: 36 }, { c: 20, t: 25 }, { c: 30, t: 25 }
        ]
      }
    ]
  },
  {
    id: "al_sodium_hydroxide",
    source: "Alfa Laval",
    title: "Sodium hydroxide — Alloys 316, 254, 2205, 904L, 33, 825, 310S, C-276, C-2000, G-30, Ni200/201",
    titleRu: "Гидроксид натрия (Alfa Laval) — Стали, никелевые сплавы и чистый никель Ni200/201",
    medium: "NaOH",
    chartType: "isocorrosion",
    xLabel: "NaOH, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 300, yStep: 50,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в NaOH. Титан Ti и PdTi не рекомендуются для концентрированных растворов.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 107 }, { c: 30, t: 115 }, { c: 40, t: 127 },
      { c: 50, t: 142 }, { c: 60, t: 160 }, { c: 70, t: 185 }, { c: 80, t: 230 }, { c: 90, t: 300 }
    ],
    curves: [
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 5, t: 165 }, { c: 10, t: 145 }, { c: 20, t: 110 }, { c: 30, t: 90 }, { c: 40, t: 75 },
          { c: 50, t: 60 }, { c: 60, t: 60 }, { c: 70, t: 60 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 30, t: 82 }, { c: 40, t: 78 }, { c: 50, t: 72 }, { c: 60, t: 70 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 30, t: 92 }, { c: 40, t: 90 }, { c: 50, t: 86 }, { c: 60, t: 82 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 30, t: 98 }, { c: 40, t: 96 }, { c: 50, t: 91 }, { c: 60, t: 87 }
        ]
      },
      {
        name: "Alloy C-2000 & 310S",
        color: "#1e3a8a",
        points: [
          { c: 30, t: 100 }, { c: 40, t: 98 }, { c: 50, t: 93 }, { c: 60, t: 90 }
        ]
      },
      {
        name: "Alloy 825",
        color: "#0f172a",
        points: [
          { c: 30, t: 115 }, { c: 40, t: 110 }, { c: 50, t: 104 }, { c: 60, t: 101 }
        ]
      },
      {
        name: "Alloy G-30",
        color: "#9333ea",
        points: [
          { c: 30, t: 130 }, { c: 40, t: 125 }, { c: 50, t: 120 }, { c: 60, t: 117 }
        ]
      },
      {
        name: "Alloy 33",
        color: "#0d9488",
        points: [
          { c: 30, t: 143 }, { c: 40, t: 140 }, { c: 50, t: 135 }, { c: 60, t: 133 }
        ]
      },
           {
        name: "Ni 200 / 201 (Чистый никель)",
        color: "#ea580c",
        points: [
          { c: 30, t: 187 }, { c: 40, t: 185 }, { c: 50, t: 185 }, { c: 60, t: 185 },
          { c: 70, t: 185 }, { c: 80, t: 195 }, { c: 90, t: 280 }
        ]
      }
    ]
  }
  ,
  {
    id: "al_nitric_acid",
    source: "Alfa Laval",
    title: "Nitric acid — Alloys 304, 316, 2205, 254, 33, C-276, C-2000, G-30, Ti1",
    titleRu: "Азотная кислота (Alfa Laval) — Стали, никелевые сплавы и Ti1",
    medium: "HNO₃",
    chartType: "isocorrosion",
    xLabel: "HNO₃, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 200, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в азотной кислоте. Пунктир — температура кипения (B.P).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 112 },
      { c: 50, t: 116 }, { c: 60, t: 119 }, { c: 70, t: 118 }, { c: 80, t: 104 }, { c: 90, t: 90 }
    ],
    curves: [
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 5, t: 98 }, { c: 10, t: 90 }, { c: 20, t: 75 }, { c: 30, t: 66 }, { c: 40, t: 57 },
          { c: 50, t: 52 }, { c: 60, t: 49 }, { c: 70, t: 45 }, { c: 80, t: 40 }, { c: 90, t: 25 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 2, t: 98 }, { c: 10, t: 99 }, { c: 20, t: 100 }, { c: 30, t: 96 }, { c: 40, t: 88 },
          { c: 50, t: 78 }, { c: 60, t: 72 }, { c: 70, t: 64 }, { c: 80, t: 56 }, { c: 90, t: 38 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 2, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 98 }, { c: 40, t: 90 },
          { c: 50, t: 80 }, { c: 60, t: 75 }, { c: 70, t: 66 }, { c: 80, t: 58 }, { c: 90, t: 40 }
        ]
      },
      {
        name: "Alloy C-2000 (Hastelloy C-2000)",
        color: "#1e3a8a",
        points: [
          { c: 20, t: 104 }, { c: 30, t: 107 }, { c: 40, t: 98 }, { c: 50, t: 90 },
          { c: 60, t: 85 }, { c: 70, t: 80 }, { c: 80, t: 72 }
        ]
      },
      {
        name: "Alloy 304",
        color: "#16a34a",
        points: [
          { c: 5, t: 125 }, { c: 10, t: 118 }, { c: 20, t: 105 }, { c: 30, t: 106 }, { c: 40, t: 108 },
          { c: 50, t: 113 }, { c: 60, t: 104 }, { c: 70, t: 87 }, { c: 80, t: 72 }, { c: 90, t: 50 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 105 }, { c: 40, t: 110 }, { c: 50, t: 107 },
          { c: 60, t: 101 }, { c: 70, t: 92 }, { c: 80, t: 78 }, { c: 90, t: 58 }
        ]
      },
      {
        name: "Alloy G-30",
        color: "#9333ea",
        points: [
          { c: 50, t: 90 }, { c: 60, t: 116 }, { c: 70, t: 114 }
        ]
      },
      {
        name: "Alloy 33",
        color: "#0d9488",
        points: [
          { c: 70, t: 105 }, { c: 80, t: 85 }, { c: 90, t: 65 }
        ]
      },
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 5, t: 180 }, { c: 10, t: 150 }, { c: 20, t: 109 }, { c: 30, t: 92 }, { c: 40, t: 89 },
          { c: 50, t: 91 }, { c: 60, t: 105 }, { c: 70, t: 180 }
        ]
      }
    ]
  },
  {
    id: "al_phosphoric_acid",
    source: "Alfa Laval",
    title: "Pure phosphoric acid — Alloys 316, 2205, 254, C-276, C-2000, G-30, Ti1, PdTi11",
    titleRu: "Фосфорная кислота (Alfa Laval) — Стали, никелевые сплавы и Ti1 / PdTi11",
    medium: "H₃PO₄",
    chartType: "isocorrosion",
    xLabel: "H₃PO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 200, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в чистой фосфорной кислоте. Пунктир — температура кипения (B.P).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 104 }, { c: 40, t: 106 },
      { c: 50, t: 110 }, { c: 60, t: 116 }, { c: 70, t: 126 }, { c: 80, t: 143 }, { c: 90, t: 166 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 100 }, { c: 5, t: 78 }, { c: 10, t: 54 }, { c: 20, t: 36 }, { c: 30, t: 24 },
          { c: 40, t: 20 }, { c: 50, t: 15 }
        ]
      },
      {
        name: "PdTi11 (Ti-Pd Gr. 11)",
        color: "#818cf8",
        points: [
          { c: 5, t: 100 }, { c: 10, t: 72 }, { c: 20, t: 52 }, { c: 30, t: 43 }, { c: 40, t: 38 },
          { c: 50, t: 34 }, { c: 60, t: 31 }, { c: 70, t: 28 }, { c: 80, t: 24 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 40, t: 103 }, { c: 50, t: 97 }, { c: 60, t: 92 }, { c: 70, t: 86 }, { c: 80, t: 82 }, { c: 90, t: 78 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 40, t: 106 }, { c: 50, t: 100 }, { c: 60, t: 95 }, { c: 70, t: 89 }, { c: 80, t: 85 }, { c: 90, t: 81 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 50, t: 110 }, { c: 60, t: 105 }, { c: 70, t: 100 }, { c: 80, t: 96 }, { c: 90, t: 90 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 60, t: 116 }, { c: 70, t: 115 }, { c: 80, t: 112 }, { c: 90, t: 102 }
        ]
      },
      {
        name: "Alloy G-30",
        color: "#9333ea",
        points: [
          { c: 60, t: 116 }, { c: 70, t: 100 }, { c: 80, t: 115 }, { c: 90, t: 120 }
        ]
      },
      {
        name: "Alloy C-2000 (Hastelloy C-2000)",
        color: "#1e3a8a",
        points: [
          { c: 60, t: 116 }, { c: 70, t: 125 }, { c: 80, t: 119 }, { c: 90, t: 122 }
        ]
      }
    ]
  },
  {
    id: "al_oxalic_acid",
    source: "Alfa Laval",
    title: "Oxalic acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Щавелевая кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "(COOH)₂",
    chartType: "isocorrosion",
    xLabel: "(COOH)₂, масс. %",
    xMin: 0, xMax: 70, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 120, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в щавелевой кислоте. Пунктир B.P — температура кипения, SP — предел растворимости.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102.5 }, { c: 30, t: 104 }, { c: 40, t: 106 }, { c: 50, t: 110 }, { c: 60, t: 116 }
    ],
    solubilityLimit: [
      { c: 4, t: 10 }, { c: 10, t: 23 }, { c: 20, t: 46 }, { c: 30, t: 61 }, { c: 40, t: 74 }, { c: 50, t: 88 }, { c: 54, t: 97 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 40 }, { c: 2, t: 32 }, { c: 5, t: 10 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 90 }, { c: 2, t: 85 }, { c: 5, t: 80 }, { c: 8, t: 77 }, { c: 10, t: 75 }, { c: 20, t: 70 }, { c: 30, t: 61 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 94 }, { c: 2, t: 92 }, { c: 5, t: 90 }, { c: 10, t: 88 }, { c: 20, t: 85 }, { c: 30, t: 82 }, { c: 40, t: 80 }, { c: 44, t: 78 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 1, t: 95 }, { c: 2, t: 92 }, { c: 5, t: 90 }, { c: 10, t: 88 }, { c: 20, t: 85 }, { c: 30, t: 83 }, { c: 40, t: 80 }, { c: 44, t: 78 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 1, t: 100 }, { c: 2, t: 97 }, { c: 5, t: 96 }, { c: 10, t: 94 }, { c: 20, t: 90 }, { c: 30, t: 87 }, { c: 40, t: 87 }, { c: 50, t: 87 }
        ]
      }
    ]
  },
  {
    id: "al_chromic_acid",
    source: "Alfa Laval",
    title: "Chromic acid — Alloys 316, 2205, 254, Ti1",
    titleRu: "Хромовая кислота (Alfa Laval) — Alloys 316, 2205, 254, Ti1",
    medium: "CrO₃",
    chartType: "isocorrosion",
    xLabel: "CrO₃, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в хромовой кислоте. Данные для Alloy C-276 отсутствуют.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 104 }, { c: 40, t: 106 }, { c: 50, t: 110 }, { c: 60, t: 115 }
    ],
    curves: [
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 95 }, { c: 2, t: 93 }, { c: 5, t: 70 }, { c: 10, t: 50 }, { c: 20, t: 20 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 2, t: 90 }, { c: 5, t: 80 }, { c: 10, t: 50 }, { c: 20, t: 30 }, { c: 30, t: 20 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 2, t: 100 }, { c: 3, t: 100 }, { c: 5, t: 90 }, { c: 10, t: 70 }, { c: 20, t: 40 }, { c: 30, t: 22 }
        ]
      },
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 100 }, { c: 5, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 104 }, { c: 40, t: 106 }, { c: 50, t: 109 }, { c: 60, t: 112 }
        ]
      }
    ]
  }
  ,
  {
    id: "al_fluoboric_acid",
    source: "Alfa Laval",
    title: "Fluoboric acid — Alloys 316, 254, 825, C-276",
    titleRu: "Борфтористоводородная кислота (Alfa Laval) — Alloys 316, 254, 825, C-276",
    medium: "HBF₄",
    chartType: "isocorrosion",
    xLabel: "HBF₄, масс. %",
    xMin: 0, xMax: 50, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 100, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в борфтористоводородной кислоте. Титан Ti1 не рекомендуется, данные по Alloy 2205 отсутствуют.",
    curves: [
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 60 }, { c: 5, t: 35 }, { c: 10, t: 20 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 1, t: 80 }, { c: 5, t: 62 }, { c: 10, t: 52 }, { c: 20, t: 39 }
        ]
      },
      {
        name: "Alloy 825",
        color: "#0f172a",
        points: [
          { c: 1, t: 82 }, { c: 5, t: 65 }, { c: 10, t: 55 }, { c: 20, t: 35 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 1, t: 100 }, { c: 5, t: 74 }, { c: 10, t: 63 }, { c: 20, t: 55 }
        ]
      }
    ]
  },
  {
    id: "al_fluosilicic_acid",
    source: "Alfa Laval",
    title: "Fluosilicic acid — Alloys 316, 254, C-276",
    titleRu: "Кремнефтористоводородная кислота (Alfa Laval) — Alloys 316, 254, C-276",
    medium: "H₂SiF₆",
    chartType: "isocorrosion",
    xLabel: "H₂SiF₆, масс. %",
    xMin: 0, xMax: 50, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 100, yStep: 10,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в кремнефтористоводородной кислоте. Титан Ti1 не рекомендуется, данные по Alloy 2205 отсутствуют.",
    curves: [
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 45 }, { c: 5, t: 25 }, { c: 10, t: 13 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 1, t: 75 }, { c: 5, t: 57 }, { c: 10, t: 47 }, { c: 20, t: 36 }, { c: 30, t: 27 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 1, t: 90 }, { c: 5, t: 70 }, { c: 10, t: 60 }, { c: 20, t: 50 }
        ]
      }
    ]
  },
  {
    id: "al_formic_acid",
    source: "Alfa Laval",
    title: "Formic acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Муравьиная кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "HCOOH",
    chartType: "isocorrosion",
    xLabel: "HCOOH, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 120, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в муравьиной кислоте. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 40, t: 106 },
      { c: 60, t: 108 }, { c: 80, t: 109 }, { c: 90, t: 106 }, { c: 100, t: 101 }
    ],
    curves: [
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 100 }, { c: 5, t: 94 }, { c: 10, t: 90 }, { c: 20, t: 83 }, { c: 40, t: 82 },
          { c: 60, t: 82 }, { c: 80, t: 83 }, { c: 90, t: 86 }, { c: 98, t: 93 }, { c: 100, t: 100 }
        ]
      },
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 100 }, { c: 10, t: 101 }, { c: 15, t: 99 }, { c: 25, t: 90 }, { c: 40, t: 85 },
          { c: 50, t: 84 }, { c: 60, t: 88 }, { c: 70, t: 97 }, { c: 80, t: 98 }, { c: 90, t: 94 }, { c: 100, t: 87 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 25, t: 97 }, { c: 40, t: 97 },
          { c: 60, t: 97 }, { c: 65, t: 95 }, { c: 85, t: 95 }, { c: 91, t: 99 }, { c: 98, t: 102 }, { c: 100, t: 100 }
        ]
      },
      {
        name: "Alloy 254",
        color: "#dc2626",
        points: [
          { c: 1, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 40, t: 105 }, { c: 60, t: 105 },
          { c: 80, t: 105 }, { c: 90, t: 105 }, { c: 98, t: 102 }, { c: 100, t: 100 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#facc15",
        points: [
          { c: 1, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 40, t: 106 }, { c: 60, t: 106 },
          { c: 80, t: 106 }, { c: 90, t: 106 }, { c: 98, t: 102 }, { c: 100, t: 101 }
        ]
      }
    ]
  },
  {
    id: "al_acetic_acid",
    source: "Alfa Laval",
    title: "Acetic acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Уксусная кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "CH₃COOH",
    chartType: "isocorrosion",
    xLabel: "CH₃COOH, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в уксусной кислоте. Ниже 125 °C все пять материалов работают одинаково до линии кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 100 }, { c: 40, t: 100 }, { c: 60, t: 102 }, { c: 80, t: 106 }, { c: 90, t: 110 }, { c: 100, t: 117 }
    ],
    curves: [
      {
        name: "Alloys 316, 2205, 254, C-276 & Ti1",
        color: "#16a34a",
        points: [
          { c: 1, t: 99 }, { c: 20, t: 99 }, { c: 40, t: 99 }, { c: 60, t: 101 }, { c: 80, t: 105 }, { c: 90, t: 109 }, { c: 100, t: 116 }
        ]
      }
    ]
  }
  ,
  {
    id: "al_citric_acid",
    source: "Alfa Laval",
    title: "Citric acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Лимонная кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "C₃H₄(OH)(COOH)₃",
    chartType: "isocorrosion",
    xLabel: "Лимонная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в лимонной кислоте. Alloys 316 и 2205 работают одинаково; Alloys 254 и C-276 также совпадают. Пунктир BP — кипение, SP — растворимость.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 100.5 }, { c: 40, t: 102.5 }, { c: 60, t: 106 }, { c: 70, t: 109 }
    ],
    solubilityLimit: [
      { c: 62, t: 20 }, { c: 70, t: 46 }, { c: 80, t: 78 }, { c: 88, t: 97 }, { c: 98, t: 120 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 99 }, { c: 20, t: 99 }, { c: 50, t: 100 }, { c: 70, t: 100 }, { c: 80, t: 100 }, { c: 88, t: 96 }
        ]
      },
      {
        name: "Alloys 316 & 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 100 }, { c: 40, t: 102 }, { c: 60, t: 106 }, { c: 70, t: 109 }, { c: 80, t: 102 }, { c: 88, t: 96 }
        ]
      },
      {
        name: "Alloys 254 & C-276 (Hastelloy C-276)",
        color: "#eab308",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 100.5 }, { c: 40, t: 102.5 }, { c: 60, t: 106.5 }, { c: 70, t: 110 }, { c: 80, t: 115 }, { c: 88, t: 125 }
        ]
      }
    ]
  },
  {
    id: "al_lactic_acid",
    source: "Alfa Laval",
    title: "Lactic acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Молочная кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "C₂H₄(OH)COOH",
    chartType: "isocorrosion",
    xLabel: "Молочная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в молочной кислоте. Alloys 254, 2205 и C-276 работают одинаково до кривой кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 105 }, { c: 70, t: 109 }, { c: 80, t: 115 }, { c: 90, t: 127 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 32, t: 101.5 }, { c: 40, t: 93 }, { c: 50, t: 92 }, { c: 60, t: 96 }, { c: 70, t: 102 }, { c: 80, t: 110 }, { c: 90, t: 122 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 105 }, { c: 70, t: 109 }, { c: 80, t: 113 }, { c: 90, t: 125 }
        ]
      },
      {
        name: "Alloys 254, 2205 & C-276 (Hastelloy C-276)",
        color: "#16a34a",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 105 }, { c: 70, t: 109 }, { c: 80, t: 115 }, { c: 90, t: 128 }
        ]
      }
    ]
  },
  {
    id: "al_tartaric_acid",
    source: "Alfa Laval",
    title: "Tartaric acid — Alloys 316, 2205, 254, C-276, Ti1",
    titleRu: "Винная кислота (Alfa Laval) — Alloys 316, 2205, 254, C-276, Ti1",
    medium: "C₂H₂(OH)₂(COOH)₂",
    chartType: "isocorrosion",
    xLabel: "Винная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 160, yStep: 20,
    note: "Пределы применения (изокоррозия 0.1 мм/год, Alfa Laval) в винной кислоте. Alloys 254 и C-276 работают одинаково. Пунктир BP — кипение, SP — предел растворимости.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 107 }, { c: 70, t: 114 }, { c: 80, t: 125 }, { c: 88, t: 140 }
    ],
    solubilityLimit: [
      { c: 60, t: 20 }, { c: 70, t: 65 }, { c: 77, t: 93 }, { c: 85, t: 121 }, { c: 90, t: 140 }
    ],
    curves: [
      {
        name: "Ti1 (Titanium Gr. 1)",
        color: "#7f1d1d",
        points: [
          { c: 1, t: 95 }, { c: 10, t: 93 }, { c: 20, t: 90 }, { c: 30, t: 80 }, { c: 40, t: 70 }, { c: 50, t: 60 }, { c: 60, t: 58 }
        ]
      },
      {
        name: "Alloy 316",
        color: "#eab308",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 53, t: 105 }, { c: 60, t: 101 }, { c: 70, t: 97 }, { c: 77, t: 93 }
        ]
      },
      {
        name: "Alloy 2205",
        color: "#0284c7",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 107 }, { c: 70, t: 113 }, { c: 75, t: 109 }, { c: 80, t: 104 }
        ]
      },
      {
        name: "Alloys 254 & C-276 (Hastelloy C-276)",
        color: "#16a34a",
        points: [
          { c: 1, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102.5 }, { c: 60, t: 108 }, { c: 70, t: 114 }, { c: 75, t: 118 }, { c: 85, t: 121 }
        ]
      }
    ]
  }
  ,
  {
    id: "al_chlorides_304",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Alloy 304 (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Alloy 304 (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 1, xMax: 100000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 140, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии Alloy 304 в воде с хлоридами при разных pH (Alfa Laval). Зона ниже/левее кривой — без коррозии (No corrosion).",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 1, t: 62 }, { c: 1.5, t: 42 }, { c: 2, t: 32 }, { c: 4, t: 20 }, { c: 7, t: 12 }, { c: 10, t: 8 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 1.7, t: 112 }, { c: 2.5, t: 80 }, { c: 4, t: 60 }, { c: 8, t: 40 }, { c: 20, t: 22 }, { c: 55, t: 10 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 13, t: 116 }, { c: 20, t: 80 }, { c: 30, t: 60 }, { c: 60, t: 40 }, { c: 120, t: 22 }, { c: 250, t: 11 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 80, t: 116 }, { c: 120, t: 80 }, { c: 180, t: 60 }, { c: 320, t: 40 }, { c: 600, t: 22 }, { c: 1050, t: 10 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 500, t: 117 }, { c: 650, t: 85 }, { c: 900, t: 62 }, { c: 1600, t: 40 }, { c: 2800, t: 24 }, { c: 4500, t: 15 }
        ]
      }
    ]
  },
  {
    id: "al_chlorides_316",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Alloy 316 (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Alloy 316 (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 1, xMax: 100000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 140, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии Alloy 316 в воде с хлоридами при разных pH (Alfa Laval). Зона ниже/левее кривой — без коррозии.",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 5, t: 122 }, { c: 7, t: 85 }, { c: 12, t: 60 }, { c: 25, t: 40 }, { c: 100, t: 20 }, { c: 500, t: 7 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 13, t: 122 }, { c: 25, t: 85 }, { c: 45, t: 60 }, { c: 100, t: 42 }, { c: 300, t: 24 }, { c: 820, t: 12 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 50, t: 122 }, { c: 95, t: 85 }, { c: 170, t: 60 }, { c: 400, t: 40 }, { c: 1300, t: 22 }, { c: 6000, t: 7 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 230, t: 122 }, { c: 420, t: 85 }, { c: 800, t: 62 }, { c: 2000, t: 42 }, { c: 8000, t: 22 }, { c: 50000, t: 7 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 1250, t: 122 }, { c: 2200, t: 85 }, { c: 3700, t: 62 }, { c: 7500, t: 42 }, { c: 22000, t: 25 }, { c: 50000, t: 17 }
        ]
      }
    ]
  },
  {
    id: "al_chlorides_2205",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Alloy 2205 (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Alloy 2205 (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 1, xMax: 100000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 140, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии дуплексной стали Alloy 2205 в воде с хлоридами при разных pH (Alfa Laval).",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 20, t: 120 }, { c: 35, t: 85 }, { c: 65, t: 62 }, { c: 140, t: 42 }, { c: 450, t: 22 }, { c: 2000, t: 7 }, { c: 5000, t: 2 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 55, t: 120 }, { c: 100, t: 90 }, { c: 180, t: 65 }, { c: 400, t: 42 }, { c: 1300, t: 24 }, { c: 5000, t: 11 }, { c: 15000, t: 4 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 170, t: 122 }, { c: 320, t: 85 }, { c: 560, t: 62 }, { c: 1200, t: 42 }, { c: 3800, t: 24 }, { c: 15000, t: 10 }, { c: 40000, t: 4 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 820, t: 122 }, { c: 1500, t: 85 }, { c: 2600, t: 62 }, { c: 5500, t: 42 }, { c: 17000, t: 24 }, { c: 32000, t: 12 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 3600, t: 124 }, { c: 6000, t: 85 }, { c: 9500, t: 62 }, { c: 17000, t: 42 }, { c: 32000, t: 26 }, { c: 50000, t: 20 }
        ]
      }
    ]
  },
  {
    id: "al_chlorides_254",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Alloy 254 (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Alloy 254 SMO (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 10, xMax: 1000000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 140, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии супераустенитной стали Alloy 254 SMO в воде с хлоридами при разных pH (Alfa Laval).",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 70, t: 122 }, { c: 150, t: 95 }, { c: 320, t: 70 }, { c: 800, t: 54 }, { c: 3000, t: 38 }, { c: 15000, t: 25 }, { c: 50000, t: 19 }, { c: 100000, t: 18 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 300, t: 122 }, { c: 600, t: 95 }, { c: 1300, t: 70 }, { c: 3200, t: 52 }, { c: 10000, t: 38 }, { c: 40000, t: 26 }, { c: 100000, t: 24 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 1350, t: 122 }, { c: 2500, t: 95 }, { c: 4800, t: 70 }, { c: 11000, t: 52 }, { c: 35000, t: 36 }, { c: 100000, t: 26 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 4700, t: 124 }, { c: 8500, t: 95 }, { c: 18000, t: 72 }, { c: 45000, t: 58 }, { c: 120000, t: 53 }, { c: 230000, t: 50 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 29000, t: 124 }, { c: 48000, t: 102 }, { c: 85000, t: 90 }, { c: 150000, t: 85 }, { c: 230000, t: 82 }
        ]
      }
    ]
  }
  ,
  {
    id: "al_chlorides_c276",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Alloy C-276 (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Alloy C-276 (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 10, xMax: 1000000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 160, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии Alloy C-276 в воде с хлоридами (Alfa Laval). При высоких концентрациях (>80 000 ppm) и низком pH возможна общая коррозия в HCl.",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 8500, t: 98 }, { c: 12000, t: 80 }, { c: 20000, t: 60 }, { c: 45000, t: 48 }, { c: 100000, t: 40 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 8200, t: 112 }, { c: 12000, t: 92 }, { c: 20000, t: 74 }, { c: 45000, t: 60 }, { c: 100000, t: 50 }, { c: 200000, t: 45 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 8200, t: 118 }, { c: 13000, t: 96 }, { c: 24000, t: 78 }, { c: 55000, t: 64 }, { c: 120000, t: 57 }, { c: 200000, t: 54 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 8200, t: 122 }, { c: 14000, t: 100 }, { c: 28000, t: 82 }, { c: 65000, t: 68 }, { c: 140000, t: 61 }, { c: 200000, t: 58 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 21000, t: 127 }, { c: 40000, t: 120 }, { c: 80000, t: 116 }, { c: 200000, t: 113 }
        ]
      }
    ]
  },
  {
    id: "al_chlorides_ti1",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Titanium Gr. 1 (Ti1) (pH 3–11)",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Титан Gr. 1 (Ti1) (pH 3–11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 10, xMax: 1000000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 180, yStep: 20,
    note: "Пределы стойкости к щелевой коррозии технического титана Grade 1 (Ti1) в воде с хлоридами (Alfa Laval).",
    curves: [
      {
        name: "pH = 3",
        color: "#dc2626",
        points: [
          { c: 4200, t: 140 }, { c: 6200, t: 100 }, { c: 10000, t: 74 }, { c: 18000, t: 58 }, { c: 34000, t: 50 }
        ]
      },
      {
        name: "pH = 5",
        color: "#ea580c",
        points: [
          { c: 6800, t: 150 }, { c: 10000, t: 124 }, { c: 18000, t: 102 }, { c: 40000, t: 86 }, { c: 100000, t: 75 }, { c: 200000, t: 72 }
        ]
      },
      {
        name: "pH = 7",
        color: "#eab308",
        points: [
          { c: 10500, t: 160 }, { c: 16000, t: 132 }, { c: 30000, t: 110 }, { c: 65000, t: 94 }, { c: 140000, t: 84 }, { c: 200000, t: 81 }
        ]
      },
      {
        name: "pH = 9",
        color: "#16a34a",
        points: [
          { c: 22000, t: 163 }, { c: 35000, t: 142 }, { c: 70000, t: 132 }, { c: 140000, t: 127 }, { c: 200000, t: 124 }
        ]
      },
      {
        name: "pH = 11",
        color: "#0284c7",
        points: [
          { c: 55000, t: 177 }, { c: 85000, t: 162 }, { c: 140000, t: 155 }, { c: 200000, t: 151 }
        ]
      }
    ]
  },
  {
    id: "al_chlorides_pdti",
    source: "Alfa Laval",
    title: "Chlorides in water (Crevice corrosion) — Pd-Titanium Gr. 7 & 11",
    titleRu: "Хлориды в воде (щелевая коррозия, Alfa Laval) — Pd-Титан (Gr. 7 и 11)",
    medium: "Cl⁻ in water",
    chartType: "isocorrosion",
    xLog: true,
    xLabel: "Концентрация хлоридов Cl⁻, ppm (лог. шкала)",
    xMin: 10, xMax: 1000000, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 40, yMax: 180, yStep: 20,
    note: "Рекомендуемый предел стойкости к щелевой коррозии палладированного титана Pd-Ti (Gr. 7 и 11) при pH = 1. Пунктир — граница общей коррозии в HCl. Для справки: морская вода ≈ 19 000 ppm Cl⁻.",
    curves: [
      {
        name: "Pd-Ti (Gr. 7 & 11) — pH = 1 (щелевая коррозия)",
        color: "#0284c7",
        points: [
          { c: 45000, t: 180 }, { c: 65000, t: 165 }, { c: 100000, t: 152 }, { c: 200000, t: 140 }, { c: 450000, t: 135 }
        ]
      },
      {
        name: "Граница общей коррозии в HCl",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 35000, t: 128 }, { c: 50000, t: 95 }, { c: 80000, t: 70 }, { c: 140000, t: 54 }, { c: 280000, t: 45 }
        ]
      }
    ]
  }
    ,
  {
    id: "ra_sulphuric_alloy625",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy 625 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy 625 / Inconel 625 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy 625 (EN 2.4856) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 5% (79°C: <0.01, 93°C: 0.06, BP: 0.40); 10% (79°C: 0.01, 93°C: 0.24); 20% (79°C: 0.02, 93°C: 0.58); 30% (66°C: 0.01, 79°C: 0.03); 50% (66°C: 0.01, 79°C: 0.89); 70% (38°C: <0.01, 52°C: 0.23); 80% (38°C: 0.05, 52°C: 0.31); 90% (24°C: <0.01, 38°C: 0.17).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy 625 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 95 }, { c: 10, t: 86 }, { c: 20, t: 86 }, { c: 30, t: 86 },
          { c: 40, t: 73 }, { c: 50, t: 73 }, { c: 60, t: 60 }, { c: 70, t: 45 },
          { c: 80, t: 45 }, { c: 90, t: 31 }
        ]
      },
      {
        name: "Alloy 625 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 5, t: 101 }, { c: 10, t: 98 }, { c: 20, t: 86 }, { c: 30, t: 86 },
          { c: 40, t: 73 }, { c: 50, t: 73 }, { c: 60, t: 66 }, { c: 70, t: 59 },
          { c: 80, t: 59 }, { c: 90, t: 46 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyc22",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy C-22 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy C-22 / Hastelloy C-22 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy C-22 (EN 2.4602) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 2% (93°C: 0.01, BP: 0.13); 5% (79°C: 0.01, 93°C: 0.03, BP: 0.23); 10% (79°C: 0.02, 93°C: 0.04, BP: 0.29); 20% (66°C: 0.01, 79°C: 0.03, 93°C: 0.28); 30% (66°C: 0.01, 79°C: 0.09); 40% (52°C: 0.01, 66°C: 0.01, 79°C: 0.31); 50% (66°C: 0.02, 79°C: 0.40); 60% (52°C: 0.01, 79°C: 0.67); 70% (66°C: 0.28); 80% (52°C: 0.09, 79°C: 1.44); 90% (66°C: 0.34, 79°C: 0.89); 96% (66°C: 0.10).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy C-22 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 98 }, { c: 10, t: 98 }, { c: 20, t: 86 }, { c: 30, t: 80 },
          { c: 40, t: 74 }, { c: 50, t: 74 }, { c: 60, t: 67 }, { c: 70, t: 52 },
          { c: 80, t: 52 }, { c: 90, t: 52 }
        ]
      },
      {
        name: "Alloy C-22 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 10, t: 102 }, { c: 20, t: 98 }, { c: 30, t: 86 }, { c: 40, t: 86 },
          { c: 50, t: 86 }, { c: 60, t: 67 }, { c: 70, t: 80 }, { c: 80, t: 67 },
          { c: 90, t: 80 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_c276_rates",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy C-276 multi-rate iso-corrosion (0.13 to 5.1 mm/y)",
    titleRu: "Серная кислота — Сплав Alloy C-276 (кривые 0.13, 0.51, 1.3 и 5.1 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 180, yStep: 20,
    note: "Многоуровневая изокоррозионная диаграмма для Hastelloy C-276 в серной кислоте: 5 mpy (0.13 мм/год), 20 mpy (0.51 мм/год), 50 mpy (1.3 мм/год) и 200 mpy (5.1 мм/год).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 },
      { c: 40, t: 114 }, { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }
    ],
    curves: [
      {
        name: "5 mpy (0.13 mm/year — стойкий)",
        color: "#16a34a",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 96 }, { c: 20, t: 85 }, { c: 30, t: 74 },
          { c: 40, t: 68 }, { c: 50, t: 66 }, { c: 60, t: 58 }, { c: 70, t: 53 },
          { c: 80, t: 52 }, { c: 88, t: 52 }, { c: 96, t: 66 }
        ]
      },
      {
        name: "20 mpy (0.51 mm/year)",
        color: "#0284c7",
        points: [
          { c: 12, t: 101 }, { c: 20, t: 94 }, { c: 30, t: 85 }, { c: 40, t: 82 },
          { c: 50, t: 78 }, { c: 60, t: 73 }, { c: 70, t: 68 }, { c: 80, t: 66 },
          { c: 88, t: 68 }, { c: 96, t: 80 }
        ]
      },
      {
        name: "50 mpy (1.3 mm/year)",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 23, t: 104 }, { c: 30, t: 100 }, { c: 40, t: 100 }, { c: 50, t: 100 },
          { c: 60, t: 98 }, { c: 70, t: 96 }, { c: 75, t: 90 }, { c: 80, t: 74 },
          { c: 88, t: 80 }, { c: 96, t: 96 }
        ]
      },
      {
        name: "200 mpy (5.1 mm/year)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 42, t: 115 }, { c: 50, t: 114 }, { c: 60, t: 114 }, { c: 70, t: 114 },
          { c: 80, t: 124 }, { c: 90, t: 128 }, { c: 96, t: 129 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyg30",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy G-30 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy G-30 / Hastelloy G-30 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy G-30 (EN 2.4603) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 5–10% (79°C: <0.01, 93°C: <0.01); 20% (79°C: <0.01, 93°C: 0.36); 30% (79°C: 0.01, 93°C: 0.55); 40% (66°C: 0.02, 79°C: 0.05, 93°C: 0.54); 50% (66°C: 0.01, 79°C: 0.26, 93°C: 0.56); 60% (52°C: <0.01, 66°C: 0.09, 79°C: 0.27); 70% (52°C: 0.01, 66°C: 0.11, 79°C: 0.36); 80% (52°C: 0.31, 66°C: 1.13); 90% (38°C: <0.01, 52°C: 0.67); 96% (52°C: 0.45).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy G-30 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 97 }, { c: 10, t: 98 }, { c: 15, t: 91 }, { c: 20, t: 86 }, { c: 30, t: 86 },
          { c: 40, t: 86 }, { c: 50, t: 74 }, { c: 60, t: 69 }, { c: 70, t: 66 }, { c: 75, t: 52 },
          { c: 80, t: 45 }, { c: 90, t: 45 }
        ]
      },
      {
        name: "Alloy G-30 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 5, t: 101 }, { c: 10, t: 99 }, { c: 20, t: 99 }, { c: 30, t: 93 }, { c: 40, t: 93 },
          { c: 50, t: 86 }, { c: 60, t: 86 }, { c: 70, t: 86 }, { c: 75, t: 73 }, { c: 80, t: 59 },
          { c: 90, t: 45 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_g30_rates",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy G-30 multi-rate iso-corrosion (0.13 to 5.0 mm/y)",
    titleRu: "Серная кислота — Сплав Alloy G-30 (кривые 0.13, 0.5, 1.3 и 5.0 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 220, yStep: 20,
    note: "Многоуровневая изокоррозионная диаграмма Haynes для Hastelloy G-30 в серной кислоте: 5 mpy (0.13 мм/год), 20 mpy (0.5 мм/год), 50 mpy (1.3 мм/год) и 200 mpy (5 мм/год).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 84, t: 220 }
    ],
    curves: [
      {
        name: "5 mpy (0.13 mm/year — стойкий)",
        color: "#16a34a",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 96 }, { c: 20, t: 86 }, { c: 30, t: 84 }, { c: 40, t: 82 },
          { c: 50, t: 74 }, { c: 60, t: 74 }, { c: 70, t: 71 }, { c: 76, t: 54 }, { c: 80, t: 46 },
          { c: 90, t: 45 }, { c: 96, t: 45 }
        ]
      },
      {
        name: "20 mpy (0.5 mm/year)",
        color: "#0284c7",
        points: [
          { c: 10, t: 98 }, { c: 20, t: 98 }, { c: 30, t: 93 }, { c: 40, t: 90 }, { c: 50, t: 90 },
          { c: 60, t: 88 }, { c: 70, t: 86 }, { c: 76, t: 69 }, { c: 80, t: 59 }, { c: 90, t: 51 },
          { c: 96, t: 54 }
        ]
      },
      {
        name: "50 mpy (1.3 mm/year)",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 15, t: 103 }, { c: 30, t: 103 }, { c: 40, t: 103 }, { c: 50, t: 109 }, { c: 56, t: 115 },
          { c: 65, t: 109 }, { c: 72, t: 98 }, { c: 78, t: 81 }, { c: 85, t: 70 }, { c: 92, t: 61 },
          { c: 96, t: 64 }
        ]
      },
      {
        name: "200 mpy (5 mm/year)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 55, t: 132 }, { c: 62, t: 127 }, { c: 70, t: 115 }, { c: 76, t: 116 }, { c: 84, t: 111 },
          { c: 88, t: 92 }, { c: 92, t: 93 }, { c: 96, t: 146 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyg35",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy G-35 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy G-35 / Hastelloy G-35 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy G-35 (EN 2.4643) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 5% (BP: 0.07); 10% (93°C: <0.01, BP: 0.11); 20% (93°C: 0.01, BP: 0.59); 30% (79°C: <0.01); 40% (66°C: <0.01, 79°C: <0.01); 50–60% (66°C: <0.01); 70% (38°C: <0.01, 52°C: 0.32); 80% (38°C: <0.01, 52°C: <0.01); 90% (38°C: <0.01, 52°C: 0.54); 96% (38°C: <0.01, 52°C: 0.50).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy G-35 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 101 }, { c: 10, t: 102 }, { c: 20, t: 99 }, { c: 30, t: 86 },
          { c: 40, t: 86 }, { c: 50, t: 73 }, { c: 60, t: 73 }, { c: 70, t: 45 },
          { c: 80, t: 59 }, { c: 90, t: 45 }
        ]
      },
      {
        name: "Alloy G-35 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 5, t: 101 }, { c: 10, t: 102 }, { c: 20, t: 99 }, { c: 30, t: 86 },
          { c: 40, t: 86 }, { c: 50, t: 73 }, { c: 60, t: 73 }, { c: 70, t: 59 },
          { c: 80, t: 59 }, { c: 90, t: 52 }
        ]
      }
    ]
  }
  ,
  {
    id: "cs_concentrated_sulphuric_acid",
    source: "Carbon Steel",
    title: "Concentrated Sulfuric Acid (62–100%) — Carbon Steel corrosion rate",
    titleRu: "Концентрированная серная кислота (62–100%) — Углеродистая сталь (скорость коррозии)",
    medium: "H₂SO₄ (конц.)",
    chartType: "corrosion_rate",
    xLabel: "H₂SO₄, масс. %",
    xMin: 62, xMax: 100, xStep: 4,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 4.0, yStep: 0.5,
    note: "Классическая диаграмма коррозии углеродистой стали в неперемешиваемой концентрированной H₂SO₄ (62–100%, 50–66 °Bé). Пик около 82% H₂SO₄ связан с образованием моногидрата (SO₃·2H₂O), минимум — при 96–98%, резкий рост >98% (олеум). Переведено из ipy (1 ipy = 25.4 мм/год).",
    curves: [
      {
        name: "27 °C (80 °F)",
        color: "#16a34a",
        points: [
          { c: 62, t: 0.43 }, { c: 66, t: 0.25 }, { c: 70, t: 0.15 }, { c: 74, t: 0.13 },
          { c: 77, t: 0.23 }, { c: 80, t: 0.69 }, { c: 82, t: 0.91 }, { c: 84, t: 0.76 },
          { c: 88, t: 0.48 }, { c: 92, t: 0.28 }, { c: 96.5, t: 0.10 }, { c: 98, t: 0.25 }, { c: 99, t: 0.41 }
        ]
      },
      {
        name: "38 °C (100 °F)",
        color: "#0284c7",
        points: [
          { c: 62, t: 0.51 }, { c: 66, t: 0.36 }, { c: 70, t: 0.25 }, { c: 74, t: 0.23 },
          { c: 77, t: 0.38 }, { c: 80, t: 1.02 }, { c: 82, t: 1.91 }, { c: 84, t: 1.32 },
          { c: 88, t: 0.81 }, { c: 92, t: 0.51 }, { c: 96.5, t: 0.23 }, { c: 98, t: 0.43 }, { c: 99, t: 0.64 }
        ]
      },
      {
        name: "49 °C (120 °F)",
        color: "#ea580c",
        points: [
          { c: 62, t: 1.52 }, { c: 64, t: 1.14 }, { c: 68, t: 0.89 }, { c: 72, t: 0.76 },
          { c: 76, t: 0.89 }, { c: 79, t: 1.40 }, { c: 82, t: 3.07 }, { c: 84, t: 1.57 },
          { c: 88, t: 1.02 }, { c: 92, t: 0.71 }, { c: 96.5, t: 0.48 }, { c: 98, t: 1.02 }, { c: 99, t: 1.63 }
        ]
      },
      {
        name: "66 °C (150 °F)",
        color: "#dc2626",
        points: [
          { c: 77, t: 1.32 }, { c: 79, t: 2.03 }, { c: 82, t: 3.45 }, { c: 84, t: 2.79 },
          { c: 86, t: 1.78 }, { c: 88, t: 1.32 }, { c: 92, t: 0.94 }, { c: 96.5, t: 0.79 },
          { c: 98, t: 1.27 }, { c: 99, t: 2.49 }
        ]
      }
    ]
  }
  ,
  {
    id: "haynes_sulphuric_b2",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Hastelloy B-2 (pure H₂SO₄, 0.13 to 1.27 mm/y)",
    titleRu: "Серная кислота (чистая) — Сплав Hastelloy B-2 (0.13, 0.51 и 1.27 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 220, yStep: 20,
    note: "Изокоррозионная диаграмма Haynes для Hastelloy B-2 в чистой серной кислоте. До ~65% H₂SO₄ сплав стоек вплоть до кипения (за исключением небольшого кармана 0.13–0.25 мм/год в зоне 0–22% при 55–90 °C).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 },
      { c: 40, t: 114 }, { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 204 }
    ],
    curves: [
      {
        name: "5 mpy (0.13 mm/year — зона в разбавленной H₂SO₄)",
        color: "#0284c7",
        points: [
          { c: 0, t: 55 }, { c: 10, t: 55 }, { c: 18, t: 56 }, { c: 22, t: 66 },
          { c: 20, t: 78 }, { c: 15, t: 85 }, { c: 8, t: 88 }, { c: 0, t: 91 }
        ]
      },
      {
        name: "5 mpy (0.13 mm/year — верхний предел в конц. H₂SO₄)",
        color: "#16a34a",
        points: [
          { c: 67, t: 156 }, { c: 75, t: 144 }, { c: 85, t: 129 }, { c: 95, t: 114 }, { c: 100, t: 106 }
        ]
      },
      {
        name: "20 mpy (0.51 mm/year)",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 73, t: 174 }, { c: 80, t: 162 }, { c: 90, t: 147 }, { c: 100, t: 132 }
        ]
      },
      {
        name: "50 mpy (1.27 mm/year)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 77, t: 189 }, { c: 85, t: 176 }, { c: 95, t: 158 }, { c: 100, t: 150 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_b2_cl200",
    source: "Nickel Alloys",
    title: "Sulfuric acid + 200 ppm Cl⁻ — Hastelloy B-2 (0.13 & 1.27 mm/y)",
    titleRu: "Серная кислота + 200 ppm хлоридов — Сплав Hastelloy B-2 (0.13 и 1.27 мм/год)",
    medium: "H₂SO₄ + 200 ppm Cl⁻",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 220, yStep: 20,
    note: "Сравнение стойкости Hastelloy B-2 в чистой H₂SO₄ и с добавлением 200 ppm хлоридов (пунктир). Хлориды снижают верхний температурный предел 0.13 мм/год в концентрированной H₂SO₄ примерно на 25–30 °C.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 },
      { c: 40, t: 114 }, { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }
    ],
    curves: [
      {
        name: "5 mpy (0.13 mm/y) — чистая H₂SO₄ (конц.)",
        color: "#16a34a",
        points: [
          { c: 67, t: 156 }, { c: 75, t: 144 }, { c: 85, t: 129 }, { c: 95, t: 114 }, { c: 100, t: 106 }
        ]
      },
      {
        name: "5 mpy (0.13 mm/y) — +200 ppm Cl⁻ (конц.)",
        color: "#0284c7",
        dashed: true,
        points: [
          { c: 51, t: 125 }, { c: 60, t: 120 }, { c: 70, t: 116 }, { c: 80, t: 103 }, { c: 90, t: 91 }, { c: 100, t: 81 }
        ]
      },
      {
        name: "5 mpy (0.13 mm/y) — +200 ppm Cl⁻ (разбавл.)",
        color: "#0ea5e9",
        dashed: true,
        points: [
          { c: 0, t: 46 }, { c: 10, t: 50 }, { c: 20, t: 54 }, { c: 28, t: 62 },
          { c: 24, t: 72 }, { c: 15, t: 74 }, { c: 0, t: 76 }
        ]
      },
      {
        name: "50 mpy (1.27 mm/y) — чистая H₂SO₄",
        color: "#dc2626",
        points: [
          { c: 77, t: 189 }, { c: 85, t: 176 }, { c: 95, t: 158 }, { c: 100, t: 150 }
        ]
      },
      {
        name: "50 mpy (1.27 mm/y) — +200 ppm Cl⁻",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 63, t: 147 }, { c: 70, t: 148 }, { c: 80, t: 158 }, { c: 90, t: 152 }, { c: 100, t: 132 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyb3",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy B-3 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy B-3 / Hastelloy B-3 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy B-3 (EN 2.4600) в серной кислоте. До ~60% H₂SO₄ сплав стоек вплоть до температуры кипения (кроме узкой зоны 0.1–0.5 мм/год в 5–10% H₂SO₄ при 52–93 °C из-за растворённого кислорода). Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёная — кипение. Лаб. данные (мм/год): 2% (38°C: 0.07, 66°C: 0.13, BP: 0.01); 5% (66°C: 0.15, 93°C: 0.11, BP: 0.01); 10% (66°C: 0.11, BP: 0.01); 20% (66°C: 0.08, BP: 0.02); 40–60% (66°C: 0.02–0.03, BP: 0.02–0.05); 70% (121°C: 0.03, 149°C: 0.11); 80% (121°C: 0.03, 149°C: 0.08, 177°C: 0.44); 90% (121°C: 0.05, 149°C: 0.14); 96% (121°C: 0.09, 135°C: 0.22).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 141 }, { c: 70, t: 165 }, { c: 75, t: 182 }, { c: 80, t: 208 }, { c: 85, t: 229 }
    ],
    curves: [
      {
        name: "Alloy B-3 — 0.1 mm/y (зона аэрации в разбавл. H₂SO₄)",
        color: "#0ea5e9",
        points: [
          { c: 5, t: 52 }, { c: 7, t: 72 }, { c: 10, t: 102 }, { c: 5, t: 93 }
        ]
      },
      {
        name: "Alloy B-3 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
          { c: 50, t: 123 }, { c: 60, t: 141 }, { c: 70, t: 149 }, { c: 80, t: 149 }, { c: 90, t: 135 }
        ]
      },
      {
        name: "Alloy B-3 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 65, t: 152 }, { c: 70, t: 162 }, { c: 75, t: 176 }, { c: 80, t: 190 }, { c: 85, t: 178 }, { c: 90, t: 163 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyc4",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy C-4 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy C-4 / Hastelloy C-4 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy C-4 (EN 2.4610) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 5% (66°C: 0.01, 79°C: 0.02, BP: 0.41); 10% (66°C: 0.01, 79°C: 0.03, 93°C: 0.19); 20% (66°C: 0.01, 79°C: 0.05, 93°C: 0.38); 30% (66°C: 0.02, 79°C: 0.07); 40% (66°C: 0.03, 79°C: 0.38); 50% (52°C: 0.01, 66°C: 0.03, 79°C: 0.63); 60% (52°C: 0.03, 66°C: 0.15); 70% (52°C: 0.06, 66°C: 0.14); 80% (52°C: 0.04, 66°C: 0.13); 90% (52°C: 0.05, 66°C: 0.19).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy C-4 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 86 }, { c: 10, t: 86 }, { c: 20, t: 86 }, { c: 30, t: 86 },
          { c: 40, t: 78 }, { c: 50, t: 69 }, { c: 60, t: 59 }, { c: 70, t: 59 },
          { c: 80, t: 59 }, { c: 90, t: 59 }
        ]
      },
      {
        name: "Alloy C-4 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 10, t: 102 }, { c: 20, t: 98 }, { c: 30, t: 93 }, { c: 40, t: 86 },
          { c: 50, t: 73 }, { c: 60, t: 73 }, { c: 70, t: 79 }, { c: 80, t: 73 },
          { c: 90, t: 73 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_c4_rates",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Hastelloy C-4 multi-rate iso-corrosion (0.13 to 5.08 mm/y)",
    titleRu: "Серная кислота — Сплав Hastelloy C-4 Fig. 49 (кривые 0.13, 0.51, 1.27 и 5.08 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 200, yStep: 20,
    note: "Многоуровневая изокоррозионная диаграмма Haynes (Figure 49) для Hastelloy C-4 в серной кислоте: 0.13 мм/год (5 mpy), 0.51 мм/год (20 mpy), 1.27 мм/год (50 mpy) и 5.08 мм/год (200 mpy).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 102 }, { c: 30, t: 103 }, { c: 40, t: 109 },
      { c: 50, t: 118 }, { c: 60, t: 132 }, { c: 70, t: 152 }, { c: 80, t: 198 }
    ],
    curves: [
      {
        name: "0.13 mm/y (5 mpy — стойкий)",
        color: "#16a34a",
        points: [
          { c: 0, t: 96 }, { c: 10, t: 88 }, { c: 20, t: 88 }, { c: 30, t: 87 }, { c: 35, t: 75 },
          { c: 40, t: 64 }, { c: 50, t: 56 }, { c: 60, t: 52 }, { c: 70, t: 50 }, { c: 80, t: 46 },
          { c: 90, t: 48 }, { c: 100, t: 62 }
        ]
      },
      {
        name: "0.51 mm/y (20 mpy)",
        color: "#0284c7",
        points: [
          { c: 12, t: 100 }, { c: 20, t: 97 }, { c: 30, t: 95 }, { c: 40, t: 89 }, { c: 45, t: 79 },
          { c: 50, t: 75 }, { c: 60, t: 75 }, { c: 70, t: 76 }, { c: 80, t: 70 }, { c: 90, t: 72 }, { c: 100, t: 86 }
        ]
      },
      {
        name: "1.27 mm/y (50 mpy)",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 0, t: 122 }, { c: 10, t: 107 }, { c: 20, t: 101 }, { c: 30, t: 100 }, { c: 40, t: 97 },
          { c: 50, t: 88 }, { c: 60, t: 87 }, { c: 70, t: 87 }, { c: 80, t: 86 }, { c: 90, t: 88 }, { c: 100, t: 94 }
        ]
      },
      {
        name: "5.08 mm/y (200 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 0, t: 132 }, { c: 10, t: 128 }, { c: 20, t: 120 }, { c: 30, t: 114 }, { c: 40, t: 112 },
          { c: 50, t: 112 }, { c: 60, t: 110 }, { c: 70, t: 105 }, { c: 78, t: 134 }, { c: 85, t: 138 }, { c: 100, t: 141 }
        ]
      }
    ]
  }
  ,
  {
    id: "ra_sulphuric_alloyc276",
    source: "Nickel Alloys",
    title: "Sulfuric acid — Alloy C-276 (0.1 mm/y & 0.5 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Сплав Alloy C-276 / Hastelloy C-276 (границы 0.1 и 0.5 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 90, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 0, yMax: 250, yStep: 50,
    note: "Изокоррозионная диаграмма для Alloy C-276 (EN 2.4819) в серной кислоте. Голубая линия — 0.1 мм/год (4 mpy), красная — 0.5 мм/год (20 mpy), зелёный пунктир — кипение. Лаб. данные (мм/год): 10% (79°C: 0.03, 93°C: 0.14); 20% (79°C: 0.05, 93°C: 0.40); 30% (79°C: 0.06, 93°C: 0.42); 40% (79°C: 0.19, 93°C: 0.48); 50–60% (66°C: 0.02, 79°C: 0.26–0.30); 70% (66°C: 0.05, 79°C: 0.16); 80% (66°C: 0.04, 79°C: 0.14); 90% (66°C: 0.03, 79°C: 0.05); 96% (79°C: 0.04, 93°C: 0.18).",
    boilingPoint: [
      { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 },
      { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }, { c: 85, t: 228 }
    ],
    curves: [
      {
        name: "Alloy C-276 — 0.1 mm/y (стойкий, < 4 mpy)",
        color: "#0284c7",
        points: [
          { c: 5, t: 86 }, { c: 10, t: 86 }, { c: 20, t: 86 }, { c: 30, t: 86 },
          { c: 40, t: 74 }, { c: 50, t: 74 }, { c: 60, t: 74 }, { c: 70, t: 74 },
          { c: 80, t: 73 }, { c: 90, t: 86 }
        ]
      },
      {
        name: "Alloy C-276 — 0.5 mm/y (предел 20 mpy)",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 21, t: 104 }, { c: 30, t: 100 }, { c: 40, t: 93 }, { c: 50, t: 86 },
          { c: 60, t: 86 }, { c: 70, t: 93 }, { c: 80, t: 86 }, { c: 90, t: 93 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_c276_cl200",
    source: "Nickel Alloys",
    title: "Sulfuric acid + 200 ppm Cl⁻ — Hastelloy C-276 (0.13 & 1.3 mm/y)",
    titleRu: "Серная кислота + 200 ppm хлоридов — Сплав Hastelloy C-276 (0.13 и 1.3 мм/год)",
    medium: "H₂SO₄ + 200 ppm Cl⁻",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 220, yStep: 20,
    note: "Сравнение стойкости Hastelloy C-276 в чистой H₂SO₄ (сплошная) и с добавлением 200 ppm хлоридов (пунктир). При наличии 200 ppm Cl⁻ граница 0.13 мм/год (5 mpy) в диапазоне 40–80% H₂SO₄ снижается с ~65 °C до ~40–45 °C.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 104 }, { c: 30, t: 108 },
      { c: 40, t: 114 }, { c: 50, t: 123 }, { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 198 }
    ],
    curves: [
      {
        name: "5 mpy (0.13 mm/y) — чистая H₂SO₄",
        color: "#16a34a",
        points: [
          { c: 2, t: 100 }, { c: 5, t: 88 }, { c: 15, t: 87 }, { c: 25, t: 86 }, { c: 35, t: 78 },
          { c: 45, t: 68 }, { c: 55, t: 62 }, { c: 70, t: 61 }, { c: 80, t: 62 }, { c: 90, t: 78 }, { c: 96, t: 92 }
        ]
      },
      {
        name: "5 mpy (0.13 mm/y) — +200 ppm Cl⁻",
        color: "#0284c7",
        dashed: true,
        points: [
          { c: 2, t: 100 }, { c: 5, t: 87 }, { c: 15, t: 82 }, { c: 25, t: 81 }, { c: 30, t: 75 },
          { c: 38, t: 48 }, { c: 45, t: 40 }, { c: 60, t: 43 }, { c: 80, t: 46 }, { c: 90, t: 50 }, { c: 96, t: 55 }
        ]
      },
      {
        name: "50 mpy (1.3 mm/y) — чистая H₂SO₄",
        color: "#dc2626",
        points: [
          { c: 25, t: 106 }, { c: 40, t: 111 }, { c: 50, t: 114 }, { c: 60, t: 114 }, { c: 70, t: 112 },
          { c: 80, t: 101 }, { c: 90, t: 104 }, { c: 96, t: 113 }
        ]
      },
      {
        name: "50 mpy (1.3 mm/y) — +200 ppm Cl⁻",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 19, t: 104 }, { c: 30, t: 98 }, { c: 40, t: 95 }, { c: 55, t: 100 }, { c: 68, t: 98 },
          { c: 80, t: 88 }, { c: 90, t: 88 }, { c: 96, t: 91 }
        ]
      }
    ]
  }
  ,
  {
    id: "haynes_sulphuric_d205_temp",
    source: "Nickel Alloys",
    title: "Concentrated Sulfuric acid — Alloy D-205 vs C-276 (80–130 °C)",
    titleRu: "Концентрированная серная кислота — Сплав Alloy D-205 vs C-276 (80–130 °C)",
    medium: "H₂SO₄ (конц.)",
    chartType: "corrosion_rate",
    xLabel: "Температура, °C",
    xMin: 80, xMax: 130, xStep: 10,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 0.40, yStep: 0.10,
    note: "Сравнение скорости коррозии высококремнистого сплава Alloy D-205 (Fe-17Cr-20Ni-5Si) и Alloy C-276 в концентрированной серной кислоте при 80–130 °C. При 99% H₂SO₄ и 130 °C скорость коррозии D-205 составляет всего 0.7 mpy (~0.018 мм/год).",
    curves: [
      {
        name: "Alloy D-205 (Fe-17Cr-20Ni-5Si)",
        color: "#0284c7",
        points: [
          { c: 80, t: 0.005 }, { c: 90, t: 0.008 }, { c: 100, t: 0.012 },
          { c: 110, t: 0.018 }, { c: 120, t: 0.025 }, { c: 130, t: 0.042 }
        ]
      },
      {
        name: "Alloy C-276 (Hastelloy C-276)",
        color: "#dc2626",
        points: [
          { c: 80, t: 0.05 }, { c: 90, t: 0.09 }, { c: 100, t: 0.19 }, { c: 110, t: 0.38 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_d205_93c",
    source: "Nickel Alloys",
    title: "Reagent Grade Sulfuric Acid at 93 °C (20–60%) — Alloy D-205",
    titleRu: "Серная кислота (20–60% H₂SO₄) при 93 °C — Alloy D-205 vs Fe-17Cr-20Ni-5Si",
    medium: "H₂SO₄",
    chartType: "corrosion_rate",
    xLabel: "H₂SO₄, масс. %",
    xMin: 20, xMax: 60, xStep: 10,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 1.4, yStep: 0.2,
    note: "Скорость коррозии сплава Alloy D-205 в реактивной серной кислоте (20–60% H₂SO₄) при 93 °C (200 °F) в сравнении с базовой сталью Fe-17Cr-20Ni-5Si.",
    curves: [
      {
        name: "Alloy D-205",
        color: "#0284c7",
        points: [
          { c: 20, t: 0.29 }, { c: 30, t: 0.29 }, { c: 40, t: 0.29 }, { c: 50, t: 0.31 }, { c: 60, t: 0.39 }
        ]
      },
      {
        name: "Fe-17Cr-20Ni-5Si",
        color: "#64748b",
        dashed: true,
        points: [
          { c: 20, t: 1.09 }, { c: 30, t: 1.18 }, { c: 40, t: 1.11 }, { c: 50, t: 1.17 }, { c: 60, t: 0.56 }
        ]
      }
    ]
  },
  {
    id: "haynes_sulphuric_d205_130c",
    source: "Nickel Alloys",
    title: "Commercial Grade Sulfuric Acid at 130 °C (96–99%) — Alloy D-205",
    titleRu: "Концентрированная H₂SO₄ (96–99%) при 130 °C — Alloy D-205 vs Fe-17Cr-20Ni-5Si",
    medium: "H₂SO₄ (конц.)",
    chartType: "corrosion_rate",
    xLabel: "H₂SO₄, масс. %",
    xMin: 96, xMax: 99, xStep: 1,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 0.12, yStep: 0.02,
    note: "Скорость коррозии Alloy D-205 в технической концентрированной серной кислоте (96–99% H₂SO₄) при 130 °C (266 °F). При 99% H₂SO₄ скорость коррозии составляет 0.01 мм/год (0.7 mpy).",
    curves: [
      {
        name: "Alloy D-205",
        color: "#0284c7",
        points: [
          { c: 96, t: 0.06 }, { c: 97, t: 0.02 }, { c: 98, t: 0.02 }, { c: 99, t: 0.01 }
        ]
      },
      {
        name: "Fe-17Cr-20Ni-5Si",
        color: "#64748b",
        dashed: true,
        points: [
          { c: 96, t: 0.09 }, { c: 97, t: 0.11 }, { c: 98, t: 0.07 }, { c: 99, t: 0.03 }
        ]
      }
    ]
  }
  ,
  {
    id: "fig2_sulphuric_80c_g_20cb3_20mo6",
    source: "Nickel Alloys",
    title: "Non-aerated Sulfuric acid at 80 °C (176 °F) — Hastelloy G, 20Cb-3, 20Mo-6",
    titleRu: "Серная кислота (неаэрированная) при 80 °C — Hastelloy G, 20Cb-3 и 20Mo-6",
    medium: "H₂SO₄",
    chartType: "corrosion_rate",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 1.8, yStep: 0.2,
    note: "Сравнение скорости коррозии сплавов Hastelloy G, Carpenter 20Cb-3 (Alloy 20) и 20Mo-6 в неаэрированной серной кислоте при 80 °C (176 °F). Переведено из mpy (1 mpy = 0.0254 мм/год; порог стойкости 0.1 мм/год ≈ 4 mpy).",
    curves: [
      {
        name: "Hastelloy alloy G",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 8, t: 0.18 }, { c: 15, t: 0.15 }, { c: 30, t: 0.18 }, { c: 45, t: 0.23 },
          { c: 60, t: 0.30 }, { c: 70, t: 0.38 }, { c: 75, t: 1.27 }, { c: 80, t: 1.57 },
          { c: 85, t: 1.60 }, { c: 90, t: 1.37 }, { c: 92, t: 1.07 }
        ]
      },
      {
        name: "20Cb-3 stainless (Alloy 20)",
        color: "#0284c7",
        dashed: true,
        points: [
          { c: 0, t: 0.03 }, { c: 10, t: 0.13 }, { c: 20, t: 0.25 }, { c: 30, t: 0.30 },
          { c: 40, t: 0.28 }, { c: 50, t: 0.23 }, { c: 60, t: 0.28 }, { c: 65, t: 0.61 },
          { c: 70, t: 1.32 }, { c: 73, t: 1.32 }, { c: 77, t: 0.43 }, { c: 82, t: 0.48 },
          { c: 90, t: 0.56 }, { c: 96, t: 0.46 }, { c: 99, t: 0.36 }
        ]
      },
      {
        name: "20Mo-6 stainless",
        color: "#16a34a",
        points: [
          { c: 8, t: 0.13 }, { c: 20, t: 0.08 }, { c: 35, t: 0.13 }, { c: 50, t: 0.20 },
          { c: 65, t: 0.23 }, { c: 72, t: 0.28 }, { c: 78, t: 0.89 }, { c: 84, t: 1.32 },
          { c: 90, t: 1.40 }, { c: 95, t: 1.22 }, { c: 98, t: 0.51 }
        ]
      }
    ]
  }
  ,
  {
    id: "sulphuric_copper_sulphate_ti",
    title: "Sulphuric acid with Copper sulphate — Titanium (Ti)",
    titleRu: "Серная кислота с добавками сульфата меди — Титан (Ti)",
    medium: "H₂SO₄ + CuSO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для титана (Ti) в чистой серной кислоте (0 мг/л) и с добавкой 200 мг/л CuSO₄ (ингибирующее действие ионов Cu²⁺). Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 48, t: 120 }
    ],
    curves: [
      {
        name: "Ti — 0 mg/l CuSO₄ (чистая H₂SO₄)",
        color: "#475569",
        points: [
          { c: 0, t: 70 }, { c: 1, t: 60 }, { c: 2, t: 48 }, { c: 4, t: 39 }, { c: 7, t: 29 }, { c: 9.5, t: 20 }
        ]
      },
      {
        name: "Ti — 200 mg/l CuSO₄",
        color: "#0284c7",
        points: [
          { c: 5, t: 78 }, { c: 8, t: 65 }, { c: 12, t: 54 }, { c: 18, t: 44 }, { c: 24, t: 36 }, { c: 28, t: 28 }, { c: 30.5, t: 20 }
        ]
      }
    ]
  }
  ,
  {
    id: "fig1_sulphuric_zeron100",
    source: "Super Duplex",
    title: "Sulfuric acid — Zeron 100 & Zeron 100AG (0.1 mm/y iso-corrosion)",
    titleRu: "Серная кислота — Супердуплекс Zeron 100 и Zeron 100AG (граница 0.1 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год (Figure 1) для супердуплексных сталей Zeron 100 (UNS S32760 / EN 1.4501) и модифицированной Zeron 100AG в серной кислоте.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 30, t: 100 }, { c: 40, t: 103 }, { c: 50, t: 118 }, { c: 58, t: 140 }
    ],
    curves: [
      {
        name: "ZERON 100 (UNS S32760)",
        color: "#0284c7",
        points: [
          { c: 10, t: 100 }, { c: 20, t: 82 }, { c: 30, t: 70 }, { c: 40, t: 60 },
          { c: 50, t: 55 }, { c: 60, t: 49 }, { c: 70, t: 43 }, { c: 75, t: 41 },
          { c: 80, t: 42 }, { c: 85, t: 45 }, { c: 90, t: 53 }, { c: 95, t: 104 }, { c: 98, t: 130 }
        ]
      },
      {
        name: "ZERON 100AG",
        color: "#16a34a",
        dashed: true,
        points: [
          { c: 10, t: 100 }, { c: 20, t: 88 }, { c: 30, t: 78 }, { c: 40, t: 70 },
          { c: 50, t: 65 }, { c: 60, t: 55 }, { c: 70, t: 48 }, { c: 75, t: 46 },
          { c: 80, t: 47 }, { c: 85, t: 49 }, { c: 90, t: 56 }, { c: 95, t: 112 }, { c: 98, t: 140 }
        ]
      }
    ]
  }
  ,
  {
    id: "exotic_sulphuric_zr702_ta",
    source: "Special Metals (Zr / Ta)",
    title: "Sulfuric acid — Zirconium (Zr 702), Tantalum (Ta), Lead, Si-Iron & Ni-Alloys",
    titleRu: "Серная кислота — Цирконий (Zr 702), Тантал (Ta), Свинец, Кремнистый чугун и сплавы Ni",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 10, yMax: 260, yStep: 50,
    note: "Сводная диаграмма областей применения (< 0.13 мм/год) в H₂SO₄ для Zr 702, Ta, Pb, Si-Iron, Ni-Mo (Alloy B), Ni-Mo-Cr (Alloy C) и Alloy 20. Цирконий Zr 702 стоек до кипения при концентрациях до ~65–70% H₂SO₄, но резко теряет стойкость выше 70–75% H₂SO₄.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 103 }, { c: 40, t: 112 }, { c: 50, t: 123 },
      { c: 60, t: 141 }, { c: 70, t: 168 }, { c: 80, t: 208 }, { c: 90, t: 256 }
    ],
    curves: [
      {
        name: "Zirconium (Zr 702) — предел стойкости",
        color: "#0284c7",
        points: [
          { c: 10, t: 255 }, { c: 20, t: 205 }, { c: 30, t: 185 }, { c: 40, t: 175 },
          { c: 55, t: 163 }, { c: 65, t: 152 }, { c: 75, t: 116 }, { c: 76, t: 55 }, { c: 80, t: 18 }, { c: 85, t: 10 }
        ]
      },
      {
        name: "Lead (Свинец Pb)",
        color: "#64748b",
        points: [
          { c: 6, t: 100 }, { c: 20, t: 94 }, { c: 40, t: 94 }, { c: 55, t: 94 },
          { c: 66, t: 146 }, { c: 75, t: 142 }, { c: 85, t: 125 }, { c: 92, t: 96 }, { c: 95, t: 74 }
        ]
      },
      {
        name: "Ni-Mo (Alloy B / B-2 / B-3)",
        color: "#16a34a",
        points: [
          { c: 10, t: 100 }, { c: 30, t: 91 }, { c: 50, t: 88 }, { c: 65, t: 78 },
          { c: 78, t: 62 }, { c: 86, t: 65 }, { c: 93, t: 75 }, { c: 100, t: 104 }
        ]
      },
      {
        name: "High-Silicon Iron (Кремнистый чугун)",
        color: "#ea580c",
        dashed: true,
        points: [
          { c: 10, t: 100 }, { c: 30, t: 86 }, { c: 50, t: 86 }, { c: 60, t: 86 },
          { c: 70, t: 132 }, { c: 75, t: 152 }, { c: 86, t: 125 }, { c: 92, t: 78 }, { c: 96, t: 96 }, { c: 100, t: 125 }
        ]
      }
    ]
  },
  {
    id: "exotic_sulphuric_tantalum_5mpy",
    source: "Special Metals (Zr / Ta)",
    title: "Sulfuric acid — Tantalum, Zirconium, Niobium, Si-Steel, Pb & Ni-Alloys (5 mpy / 0.13 mm/y)",
    titleRu: "Серная кислота — Тантал, Цирконий, Ниобий, Высококремнистая сталь и др. (граница 0.13 мм/год)",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 270, yStep: 30,
    note: "Сравнительная изокоррозионная диаграмма (5 mpy = 0.13 мм/год) в H₂SO₄ для Тантала (Ta), Циркония (Zr), Ниобия (Nb), Высококремнистой стали (High-Silicon Steel), Свинца (Pb), Alloy 20, Alloy B и Alloy C (переведено из °F в °C).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 112 }, { c: 50, t: 123 },
      { c: 60, t: 138 }, { c: 70, t: 162 }, { c: 80, t: 204 }, { c: 90, t: 255 }
    ],
    curves: [
      {
        name: "Tantalum (Тантал Ta — 0.13 мм/год)",
        color: "#1e3a8a",
        dashed: true,
        points: [
          { c: 8, t: 250 }, { c: 30, t: 250 }, { c: 60, t: 250 }, { c: 68, t: 238 },
          { c: 72, t: 202 }, { c: 80, t: 192 }, { c: 96, t: 192 }
        ]
      },
      {
        name: "Zirconium (Цирконий Zr)",
        color: "#0284c7",
        points: [
          { c: 8, t: 250 }, { c: 15, t: 205 }, { c: 25, t: 185 }, { c: 40, t: 171 },
          { c: 55, t: 163 }, { c: 68, t: 154 }, { c: 74, t: 124 }, { c: 77, t: 74 }, { c: 78, t: 38 }
        ]
      },
      {
        name: "High-Silicon Steel (Высококремнистая сталь)",
        color: "#ea580c",
        points: [
          { c: 7, t: 99 }, { c: 15, t: 76 }, { c: 25, t: 62 }, { c: 35, t: 64 },
          { c: 45, t: 88 }, { c: 55, t: 116 }, { c: 64, t: 141 }, { c: 69, t: 154 }
        ]
      },
      {
        name: "Lead (Свинец Pb)",
        color: "#64748b",
        points: [
          { c: 5, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 108 }, { c: 55, t: 123 },
          { c: 62, t: 126 }, { c: 75, t: 112 }, { c: 84, t: 98 }, { c: 87, t: 78 }, { c: 89, t: 48 }
        ]
      },
      {
        name: "Niobium (Ниобий Nb)",
        color: "#9333ea",
        points: [
          { c: 40, t: 65 }, { c: 50, t: 74 }, { c: 60, t: 82 }, { c: 70, t: 88 }, { c: 78, t: 93 }
        ]
      },
      {
        name: "Ni-Based Alloy B (Hastelloy B)",
        color: "#16a34a",
        points: [
          { c: 8, t: 48 }, { c: 25, t: 54 }, { c: 40, t: 66 }, { c: 55, t: 82 },
          { c: 70, t: 92 }, { c: 85, t: 98 }, { c: 96, t: 104 }
        ]
      },
      {
        name: "Ni-Based Alloy C (Hastelloy C)",
        color: "#eab308",
        points: [
          { c: 8, t: 96 }, { c: 25, t: 94 }, { c: 40, t: 86 }, { c: 55, t: 72 },
          { c: 70, t: 58 }, { c: 85, t: 52 }, { c: 96, t: 82 }
        ]
      },
      {
        name: "Alloy 20",
        color: "#dc2626",
        points: [
          { c: 8, t: 88 }, { c: 25, t: 82 }, { c: 40, t: 64 }, { c: 55, t: 60 },
          { c: 70, t: 54 }, { c: 85, t: 49 }, { c: 94, t: 65 }
        ]
      }
    ]
  }
];
