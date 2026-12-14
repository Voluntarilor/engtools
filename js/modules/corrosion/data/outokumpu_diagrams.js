export const OUTOKUMPU_DIAGRAMS = [
  {
    id: "sulphuric_chromic_304l",
    title: "Sulphuric acid with Chromic acid (Core 304L/4307)",
    titleRu: "Серная кислота с добавками хромовой кислоты (Core 304L/4307)",
    medium: "H₂SO₄ + CrO₃",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для Core 304L/4307 в чистой серной кислоте и с добавками CrO₃. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 45, t: 118 }
    ],
    curves: [
      {
        name: "0% CrO₃ (чистая H₂SO₄)",
        color: "#64748b",
        points: [
          { c: 0, t: 38 }, { c: 2, t: 28 }, { c: 4, t: 20 },
          { c: 86, t: 20 }, { c: 90, t: 26 }, { c: 94, t: 38 }, { c: 98, t: 44 }
        ]
      },
      {
        name: "10% CrO₃",
        color: "#8b5cf6",
        points: [
          { c: 0, t: 62 }, { c: 10, t: 48 }, { c: 20, t: 39 }, { c: 30, t: 33 },
          { c: 40, t: 33 }, { c: 50, t: 36 }, { c: 60, t: 37 }, { c: 70, t: 40 },
          { c: 80, t: 48 }, { c: 88, t: 60 }
        ]
      },
      {
        name: "5% CrO₃",
        color: "#0284c7",
        points: [
          { c: 0, t: 72 }, { c: 10, t: 61 }, { c: 20, t: 51 }, { c: 30, t: 43 },
          { c: 40, t: 37 }, { c: 50, t: 36 }, { c: 60, t: 37 }, { c: 70, t: 40 },
          { c: 80, t: 48 }, { c: 88, t: 60 }
        ]
      },
      {
        name: "2% CrO₃",
        color: "#16a34a",
        points: [
          { c: 0, t: 84 }, { c: 10, t: 74 }, { c: 20, t: 64 }, { c: 30, t: 56 },
          { c: 40, t: 49 }, { c: 50, t: 43 }, { c: 60, t: 40 }, { c: 70, t: 42 },
          { c: 80, t: 52 }, { c: 90, t: 68 }, { c: 98, t: 86 }
        ]
      },
      {
        name: "0.2–0.5% CrO₃",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 92 }, { c: 20, t: 84 }, { c: 30, t: 76 },
          { c: 40, t: 67 }, { c: 50, t: 56 }, { c: 60, t: 45 }, { c: 70, t: 43 },
          { c: 80, t: 52 }, { c: 90, t: 68 }, { c: 98, t: 86 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_chromic_316l",
    title: "Sulphuric acid with Chromic acid (Supra 316L/4404)",
    titleRu: "Серная кислота с добавками хромовой кислоты (Supra 316L/4404)",
    medium: "H₂SO₄ + CrO₃",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для Supra 316L/4404 в чистой серной кислоте и с добавками CrO₃. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 45, t: 118 }
    ],
    curves: [
      {
        name: "0% CrO₃ (чистая H₂SO₄)",
        color: "#64748b",
        points: [
          { c: 0, t: 90 }, { c: 5, t: 63 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 38 }, { c: 22, t: 20 },
          { c: 85, t: 20 }, { c: 90, t: 32 }, { c: 95, t: 52 }, { c: 98, t: 56 }
        ]
      },
      {
        name: "10% CrO₃",
        color: "#8b5cf6",
        points: [
          { c: 0, t: 62 }, { c: 10, t: 51 }, { c: 20, t: 42 }, { c: 30, t: 35 },
          { c: 40, t: 31 }, { c: 50, t: 31 }, { c: 60, t: 32 }, { c: 70, t: 36 },
          { c: 80, t: 46 }, { c: 88, t: 58 }
        ]
      },
      {
        name: "5% CrO₃",
        color: "#0284c7",
        points: [
          { c: 0, t: 74 }, { c: 10, t: 63 }, { c: 20, t: 53 }, { c: 30, t: 44 },
          { c: 40, t: 38 }, { c: 50, t: 35 }, { c: 60, t: 34 }, { c: 70, t: 37 },
          { c: 80, t: 46 }, { c: 88, t: 58 }
        ]
      },
      {
        name: "2% CrO₃",
        color: "#16a34a",
        points: [
          { c: 0, t: 86 }, { c: 10, t: 76 }, { c: 20, t: 66 }, { c: 30, t: 58 },
          { c: 40, t: 50 }, { c: 50, t: 44 }, { c: 60, t: 39 }, { c: 70, t: 41 },
          { c: 80, t: 50 }, { c: 90, t: 68 }, { c: 98, t: 85 }
        ]
      },
      {
        name: "0.2–0.5% CrO₃",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 92 }, { c: 20, t: 84 }, { c: 30, t: 76 },
          { c: 40, t: 68 }, { c: 50, t: 58 }, { c: 60, t: 47 }, { c: 70, t: 45 },
          { c: 80, t: 50 }, { c: 90, t: 68 }, { c: 98, t: 85 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_iron_sulphate_316l",
    title: "Sulphuric acid with Iron sulphate (Supra 316L/4404)",
    titleRu: "Серная кислота с добавками сульфата железа (Supra 316L/4404)",
    medium: "H₂SO₄ + FeSO₄ / Fe₂(SO₄)₃",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 50, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для Supra 316L/4404 в чистой серной кислоте и с добавками сульфатов железа(II) и железа(III).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 50, t: 121 }
    ],
    curves: [
      {
        name: "Pure H₂SO₄ (чистая)",
        color: "#64748b",
        points: [
          { c: 0, t: 88 }, { c: 5, t: 63 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 38 }, { c: 22, t: 20 }
        ]
      },
      {
        name: "0.05% FeSO₄",
        color: "#0284c7",
        points: [
          { c: 0, t: 98 }, { c: 5, t: 78 }, { c: 10, t: 68 }, { c: 15, t: 62 },
          { c: 20, t: 59 }, { c: 25, t: 56 }, { c: 30, t: 50 }, { c: 35, t: 35 }, { c: 37, t: 20 }
        ]
      },
      {
        name: "0.02% Fe₂(SO₄)₃",
        color: "#16a34a",
        points: [
          { c: 0, t: 100 }, { c: 5, t: 84 }, { c: 10, t: 74 }, { c: 15, t: 67 },
          { c: 20, t: 63 }, { c: 25, t: 60 }, { c: 30, t: 55 }, { c: 35, t: 45 }, { c: 39, t: 20 }
        ]
      },
      {
        name: "0.05% Fe₂(SO₄)₃",
        color: "#ea580c",
        points: [
          { c: 8, t: 100 }, { c: 10, t: 94 }, { c: 15, t: 83 }, { c: 20, t: 75 },
          { c: 25, t: 68 }, { c: 30, t: 60 }, { c: 35, t: 48 }, { c: 39, t: 20 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_copper_sulphate_316l",
    title: "Sulphuric acid with Copper sulphate (Supra 316L/4404)",
    titleRu: "Серная кислота с добавками сульфата меди (Supra 316L/4404)",
    medium: "H₂SO₄ + CuSO₄",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для Supra 316L/4404 в чистой серной кислоте и с добавками CuSO₄ (100–300 мг/л).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 45, t: 118 }
    ],
    curves: [
      {
        name: "0 mg/l CuSO₄ (чистая H₂SO₄)",
        color: "#64748b",
        points: [
          { c: 0, t: 89 }, { c: 5, t: 63 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 38 }, { c: 22, t: 20 },
          { c: 86, t: 20 }, { c: 90, t: 32 }, { c: 95, t: 52 }, { c: 98, t: 56 }
        ]
      },
      {
        name: "100 mg/l CuSO₄",
        color: "#0284c7",
        points: [
          { c: 10, t: 78 }, { c: 20, t: 65 }, { c: 30, t: 55 }, { c: 40, t: 47 }, { c: 45, t: 36 }, { c: 46, t: 20 }
        ]
      },
      {
        name: "200 mg/l CuSO₄",
        color: "#16a34a",
        points: [
          { c: 10, t: 81 }, { c: 20, t: 68 }, { c: 30, t: 58 }, { c: 40, t: 50 }, { c: 45, t: 38 }, { c: 46, t: 20 }
        ]
      },
      {
        name: "300 mg/l CuSO₄",
        color: "#ea580c",
        points: [
          { c: 10, t: 88 }, { c: 20, t: 74 }, { c: 30, t: 64 }, { c: 40, t: 54 }, { c: 45, t: 40 }, { c: 46, t: 20 }
        ]
      }
    ]
  },
  {
    id: "tartaric_acid",
    title: "Tartaric acid (Core 304L, Supra 316L, Supra 444)",
    titleRu: "Винная кислота (Core 304L, Supra 316L, Supra 444)",
    medium: "C₂H₂(OH)₂(COOH)₂",
    xLabel: "Винная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой винной кислоте. Пунктир — температура кипения, штрих-пунктир — предел растворимости.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 103 }, { c: 60, t: 108 }, { c: 75, t: 118 }
    ],
    solubilityLimit: [
      { c: 57, t: 20 }, { c: 65, t: 40 }, { c: 73, t: 65 }, { c: 82, t: 100 }, { c: 90, t: 140 }
    ],
    curves: [
      {
        name: "Core 304L / 4307",
        color: "#0284c7",
        points: [
          { c: 10, t: 101 }, { c: 20, t: 87 }, { c: 25, t: 78 }, { c: 40, t: 78 }, { c: 50, t: 78 }
        ]
      },
      {
        name: "Supra 316L / 4404",
        color: "#16a34a",
        points: [
          { c: 60, t: 108 }, { c: 75, t: 118 }, { c: 80, t: 105 }, { c: 83, t: 97 }
        ]
      },
      {
        name: "Supra 444 / 4521",
        color: "#ea580c",
        points: [
          { c: 75, t: 118 }, { c: 80, t: 115 }, { c: 85, t: 112 }
        ]
      }
    ]
  }
  ,
  {
    id: "sulphuric_acid_duplex",
    title: "Sulphuric acid — Duplex stainless steels",
    titleRu: "Серная кислота (чистая, естественно аэрированная) — Дуплексные стали",
    medium: "H₂SO₄",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для дуплексных сталей Forta в чистой естественно аэрированной серной кислоте (в сравнении с CS, 316L, 904L и Ti).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 50, t: 121 }, { c: 60, t: 132 }
    ],
    curves: [
      {
        name: "Carbon Steel",
        color: "#64748b",
        points: [
          { c: 76, t: 20 }, { c: 82, t: 22 }, { c: 86, t: 22 }, { c: 92, t: 28 }, { c: 96, t: 38 }, { c: 98, t: 40 }
        ]
      },
      {
        name: "Forta LDX 2101",
        color: "#84cc16",
        points: [
          { c: 0, t: 46 }, { c: 2, t: 38 }, { c: 5, t: 26 }, { c: 6, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 40 }, { c: 96, t: 42 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 0, t: 92 }, { c: 2, t: 74 }, { c: 5, t: 54 }, { c: 10, t: 40 }, { c: 15, t: 32 }, { c: 20, t: 24 }, { c: 21, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 40 }, { c: 96, t: 42 }
        ]
      },
      {
        name: "Forta LDX 2404",
        color: "#059669",
        points: [
          { c: 0, t: 97 }, { c: 5, t: 72 }, { c: 10, t: 56 }, { c: 15, t: 46 }, { c: 20, t: 39 }, { c: 25, t: 34 }, { c: 30, t: 30 }, { c: 38, t: 20 }
        ]
      },
      {
        name: "Forta DX 2205",
        color: "#15803d",
        points: [
          { c: 0, t: 100 }, { c: 5, t: 81 }, { c: 10, t: 68 }, { c: 15, t: 58 }, { c: 20, t: 51 }, { c: 25, t: 46 }, { c: 30, t: 41 }, { c: 35, t: 35 }, { c: 40, t: 27 }, { c: 44, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 42 }, { c: 96, t: 48 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 94 }, { c: 20, t: 84 }, { c: 30, t: 72 }, { c: 35, t: 62 }, { c: 40, t: 44 }, { c: 45, t: 33 }, { c: 50, t: 26 }, { c: 53, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 44 }, { c: 96, t: 68 }, { c: 98, t: 76 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0, t: 89 }, { c: 5, t: 63 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 38 }, { c: 22, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 42 }, { c: 96, t: 54 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 88 }, { c: 20, t: 78 }, { c: 30, t: 68 }, { c: 40, t: 60 }, { c: 50, t: 54 }, { c: 60, t: 51 }, { c: 70, t: 49 }, { c: 76, t: 44 }, { c: 80, t: 38 }, { c: 85, t: 42 }, { c: 90, t: 44 }, { c: 96, t: 54 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 0, t: 92 }, { c: 2, t: 52 }, { c: 5, t: 36 }, { c: 10, t: 27 }, { c: 15, t: 20 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_deaerated_904l",
    title: "Sulphuric acid, deaerated (Ultra 904L)",
    titleRu: "Серная кислота, деаэрированная vs аэрированная (Ultra 904L)",
    medium: "H₂SO₄ (deaerated)",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Сравнение изокоррозионных кривых 0.1 мм/год для Ultra 904L в естественно аэрированной и деаэрированной серной кислоте.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 50, t: 121 }, { c: 60, t: 132 }
    ],
    curves: [
      {
        name: "Ultra 904L (деаэрированная)",
        color: "#0284c7",
        points: [
          { c: 0, t: 100 }, { c: 5, t: 87 }, { c: 10, t: 74 }, { c: 20, t: 62 }, { c: 30, t: 55 },
          { c: 40, t: 51 }, { c: 50, t: 48 }, { c: 60, t: 42 }
        ]
      },
      {
        name: "Ultra 904L (аэрированная)",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 5, t: 94 }, { c: 10, t: 88 }, { c: 20, t: 76 }, { c: 30, t: 62 },
          { c: 40, t: 48 }, { c: 50, t: 55 }, { c: 60, t: 63 }, { c: 70, t: 60 }, { c: 80, t: 42 },
          { c: 86, t: 36 }, { c: 92, t: 41 }, { c: 98, t: 48 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_cl_200ppm_duplex",
    title: "Sulphuric acid + 200 ppm Cl⁻ — Duplex stainless steels",
    titleRu: "Серная кислота + 200 ppm хлоридов — Дуплексные стали",
    medium: "H₂SO₄ + 200 ppm Cl⁻",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 30, xStep: 5,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для дуплексных сталей Forta в естественно аэрированной H₂SO₄ с добавлением 200 ppm Cl⁻ (в сравнении с Supra 316L/4404).",
    curves: [
      {
        name: "Forta LDX 2101",
        color: "#84cc16",
        points: [
          { c: 1, t: 90 }, { c: 2, t: 74 }, { c: 4, t: 48 }, { c: 6, t: 32 }, { c: 8, t: 20 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 2, t: 96 }, { c: 4, t: 76 }, { c: 6, t: 60 }, { c: 8, t: 45 }, { c: 10, t: 30 }, { c: 11, t: 20 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 1, t: 76 }, { c: 2, t: 68 }, { c: 5, t: 61 }, { c: 10, t: 57 }, { c: 15, t: 53 }, { c: 20, t: 43 }, { c: 25, t: 27 }, { c: 27, t: 20 }
        ]
      },
      {
        name: "Forta LDX 2404",
        color: "#059669",
        points: [
          { c: 2, t: 97 }, { c: 5, t: 80 }, { c: 8, t: 66 }, { c: 12, t: 56 }, { c: 16, t: 46 }, { c: 18, t: 34 }, { c: 19, t: 20 }
        ]
      },
      {
        name: "Forta DX 2205",
        color: "#15803d",
        points: [
          { c: 2, t: 97 }, { c: 5, t: 84 }, { c: 10, t: 68 }, { c: 15, t: 54 }, { c: 18, t: 42 }, { c: 21, t: 28 }, { c: 22, t: 20 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 2, t: 97 }, { c: 5, t: 94 }, { c: 8, t: 89 }, { c: 12, t: 76 }, { c: 15, t: 62 }, { c: 18, t: 48 }, { c: 22, t: 34 }, { c: 26, t: 20 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_cl_200ppm_austenitic",
    title: "Sulphuric acid + 200 ppm Cl⁻ — Austenitic stainless steels",
    titleRu: "Серная кислота + 200 ppm хлоридов — Аустенитные стали",
    medium: "H₂SO₄ + 200 ppm Cl⁻",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для аустенитных сталей Supra и Ultra в естественно аэрированной H₂SO₄ с добавлением 200 ppm Cl⁻.",
    curves: [
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 1, t: 84 }, { c: 2, t: 70 }, { c: 5, t: 62 }, { c: 10, t: 58 }, { c: 15, t: 54 },
          { c: 20, t: 42 }, { c: 25, t: 28 }, { c: 27, t: 20 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 1, t: 88 }, { c: 5, t: 75 }, { c: 10, t: 66 }, { c: 15, t: 60 }, { c: 20, t: 54 },
          { c: 25, t: 44 }, { c: 30, t: 32 }, { c: 34, t: 20 },
          { c: 62, t: 20 }, { c: 70, t: 31 }, { c: 80, t: 34 }, { c: 90, t: 21 }, { c: 91, t: 20 },
          { c: 95, t: 20 }, { c: 98, t: 34 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 1, t: 88 }, { c: 5, t: 75 }, { c: 10, t: 66 }, { c: 15, t: 60 }, { c: 20, t: 53 },
          { c: 30, t: 38 }, { c: 40, t: 23 }, { c: 42, t: 20 },
          { c: 61, t: 20 }, { c: 70, t: 33 }, { c: 80, t: 37 }, { c: 90, t: 25 }, { c: 94, t: 20 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_cl_2000ppm_duplex",
    title: "Sulphuric acid + 2000 ppm Cl⁻ — Duplex stainless steels",
    titleRu: "Серная кислота + 2000 ppm хлоридов — Дуплексные стали",
    medium: "H₂SO₄ + 2000 ppm Cl⁻",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 30, xStep: 5,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для дуплексных сталей Forta в естественно аэрированной H₂SO₄ с добавлением 2000 ppm Cl⁻ (в сравнении с Supra 316L/4404).",
    curves: [
      {
        name: "Forta LDX 2101",
        color: "#84cc16",
        points: [
          { c: 1, t: 72 }, { c: 2, t: 48 }, { c: 4, t: 26 }, { c: 5, t: 20 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 1, t: 90 }, { c: 2, t: 70 }, { c: 4, t: 48 }, { c: 6, t: 36 }, { c: 8, t: 30 }, { c: 10, t: 26 }, { c: 14, t: 20 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 1, t: 72 }, { c: 2, t: 62 }, { c: 4, t: 54 }, { c: 6, t: 50 }, { c: 10, t: 41 }, { c: 14, t: 28 }, { c: 16, t: 20 }
        ]
      },
      {
        name: "Forta LDX 2404",
        color: "#059669",
        points: [
          { c: 1, t: 97 }, { c: 2, t: 88 }, { c: 4, t: 74 }, { c: 6, t: 66 }, { c: 10, t: 46 }, { c: 14, t: 28 }, { c: 16, t: 20 }
        ]
      },
      {
        name: "Forta DX 2205",
        color: "#15803d",
        points: [
          { c: 1, t: 97 }, { c: 2, t: 91 }, { c: 4, t: 80 }, { c: 6, t: 72 }, { c: 10, t: 48 }, { c: 14, t: 32 }, { c: 17, t: 20 }
        ]
      },
           {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 1, t: 97 }, { c: 2, t: 95 }, { c: 4, t: 90 }, { c: 6, t: 84 }, { c: 10, t: 68 }, { c: 14, t: 52 }, { c: 17, t: 40 }
        ]
      }
    ]
  },
  {
    id: "sulphuric_cl_2000ppm_austenitic",
    title: "Sulphuric acid + 2000 ppm Cl⁻ — Austenitic stainless steels",
    titleRu: "Серная кислота + 2000 ppm хлоридов — Аустенитные стали",
    medium: "H₂SO₄ + 2000 ppm Cl⁻",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для аустенитных сталей Supra и Ultra в естественно аэрированной H₂SO₄ с добавлением 2000 ppm Cl⁻ (объединённый диапазон 0–100%).",
    curves: [
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 1, t: 68 }, { c: 3, t: 58 }, { c: 6, t: 44 }, { c: 10, t: 38 }, { c: 15, t: 31 }, { c: 20, t: 20 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 1, t: 74 }, { c: 5, t: 58 }, { c: 10, t: 46 }, { c: 15, t: 38 }, { c: 20, t: 29 }, { c: 25, t: 20 },
          { c: 76, t: 20 }, { c: 80, t: 28 }, { c: 84, t: 32 }, { c: 90, t: 38 }, { c: 96, t: 41 }, { c: 98, t: 35 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        dashed: true,
        points: [
          { c: 3, t: 76 }, { c: 6, t: 62 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 37 }, { c: 25, t: 29 }, { c: 30, t: 20 },
          { c: 60, t: 20 }, { c: 68, t: 28 }, { c: 75, t: 34 }, { c: 82, t: 34 }, { c: 90, t: 24 }, { c: 94, t: 20 }
        ]
      },
      {
        name: "Ultra 4565",
        color: "#9333ea",
        dashed: true,
        points: [
          { c: 3, t: 94 }, { c: 8, t: 76 }, { c: 12, t: 62 }, { c: 18, t: 50 }, { c: 25, t: 39 }, { c: 35, t: 28 }, { c: 45, t: 20 },
          { c: 65, t: 20 }, { c: 72, t: 32 }, { c: 78, t: 36 }, { c: 85, t: 36 }, { c: 92, t: 32 }, { c: 96, t: 36 }
        ]
      },
      {
        name: "Ultra 654 SMO",
        color: "#be123c",
        points: [
          { c: 3, t: 97 }, { c: 8, t: 88 }, { c: 12, t: 82 }, { c: 18, t: 72 }, { c: 25, t: 62 }, { c: 32, t: 52 }, { c: 40, t: 41 }, { c: 48, t: 28 }, { c: 50, t: 25 },
          { c: 60, t: 20 }, { c: 66, t: 27 }, { c: 72, t: 33 }, { c: 78, t: 40 }, { c: 83, t: 44 }, { c: 88, t: 35 }, { c: 92, t: 28 }, { c: 96, t: 38 }
        ]
      }
    ]
  }
  ,
  {
    id: "sulphuric_acid_austenitic",
    title: "Sulphuric acid — Austenitic stainless steels",
    titleRu: "Серная кислота (чистая, естественно аэрированная) — Аустенитные стали",
    medium: "H₂SO₄",
    chartType: "isocorrosion",
    xLabel: "H₂SO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для аустенитных сталей Core, Supra и Ultra в естественно аэрированной серной кислоте. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 104 }, { c: 30, t: 108 }, { c: 40, t: 114 }, { c: 50, t: 121 }, { c: 60, t: 132 }
    ],
    curves: [
      {
        name: "Core 304L/4307",
        color: "#3b82f6",
        points: [
          { c: 0, t: 38 }, { c: 2, t: 28 }, { c: 4, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 40 }, { c: 96, t: 42 }, { c: 98, t: 45 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0, t: 89 }, { c: 5, t: 63 }, { c: 10, t: 52 }, { c: 15, t: 44 }, { c: 20, t: 38 }, { c: 22, t: 20 },
          { c: 84, t: 20 }, { c: 88, t: 32 }, { c: 92, t: 42 }, { c: 96, t: 54 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 88 }, { c: 20, t: 78 }, { c: 30, t: 68 }, { c: 40, t: 60 },
          { c: 50, t: 54 }, { c: 60, t: 51 }, { c: 70, t: 49 }, { c: 76, t: 44 }, { c: 80, t: 38 },
          { c: 85, t: 42 }, { c: 90, t: 44 }, { c: 96, t: 54 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 92 }, { c: 20, t: 82 }, { c: 30, t: 72 }, { c: 40, t: 62 },
          { c: 50, t: 48 }, { c: 60, t: 37 }, { c: 70, t: 29 }, { c: 78, t: 20 },
          { c: 86, t: 20 }, { c: 90, t: 31 }, { c: 94, t: 42 }, { c: 98, t: 50 }
        ]
      },
      {
        name: "Ultra 4565",
        color: "#9333ea",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 92 }, { c: 20, t: 82 }, { c: 30, t: 72 }, { c: 40, t: 63 },
          { c: 50, t: 53 }, { c: 60, t: 42 }, { c: 70, t: 32 }, { c: 80, t: 22 }, { c: 82, t: 20 },
          { c: 86, t: 20 }, { c: 90, t: 32 }, { c: 94, t: 43 }, { c: 98, t: 52 }
        ]
      },
      {
        name: "Ultra 654 SMO",
        color: "#be123c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 94 }, { c: 20, t: 88 }, { c: 30, t: 78 }, { c: 40, t: 67 },
          { c: 50, t: 55 }, { c: 60, t: 42 }, { c: 70, t: 32 }, { c: 80, t: 22 }, { c: 82, t: 20 },
          { c: 86, t: 20 }, { c: 90, t: 32 }, { c: 94, t: 43 }, { c: 98, t: 52 }
        ]
      }
    ]
  },
  {
    id: "sodium_hydroxide",
    title: "Sodium hydroxide (Core 304L, Supra 316L, Ultra 904L, Ti)",
    titleRu: "Гидроксид натрия / каустическая сода (NaOH)",
    medium: "NaOH",
    chartType: "isocorrosion",
    xLabel: "NaOH, масс. %",
    xMin: 0, xMax: 100, xStep: 10,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 180, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в NaOH. Заштрихованная зона выше ~120 °C (от 20% до 70% NaOH) — повышенный риск коррозионного растрескивания под напряжением (SCC).",
    sccZone: [
      { c: 20, t: 180 }, { c: 30, t: 120 }, { c: 50, t: 145 }, { c: 70, t: 168 }, { c: 70, t: 180 }
    ],
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 102 }, { c: 20, t: 107 }, { c: 30, t: 115 }, { c: 40, t: 127 }, { c: 50, t: 142 }, { c: 60, t: 160 }
    ],
    solubilityLimit: [
      { c: 50, t: 20 }, { c: 55, t: 50 }, { c: 72, t: 68 }, { c: 75, t: 100 }, { c: 78, t: 135 }
    ],
    curves: [
      {
        name: "Core 304L/4307 & Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 20, t: 180 }, { c: 30, t: 124 }, { c: 35, t: 104 }, { c: 40, t: 96 }, { c: 50, t: 90 }, { c: 60, t: 88 }, { c: 70, t: 92 }, { c: 75, t: 96 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 20, t: 180 }, { c: 30, t: 120 }, { c: 40, t: 132 }, { c: 50, t: 145 }, { c: 60, t: 158 }, { c: 70, t: 168 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 20, t: 112 }, { c: 30, t: 92 }, { c: 40, t: 81 }, { c: 50, t: 90 }, { c: 60, t: 108 }, { c: 70, t: 128 }
        ]
      }
    ]
  },
  {
    id: "phosphoric_chlorides_316l",
    title: "Phosphoric acid (76%) with Chlorides — Supra 316L/4404",
    titleRu: "Фосфорная кислота (76%) с добавками хлоридов — Supra 316L/4404",
    medium: "76% H₃PO₄ + Cl⁻",
    chartType: "corrosion_rate",
    xLog: true,
    yLog: true,
    xLabel: "Cl⁻, ppm (логарифм. шкала)",
    xMin: 1, xMax: 1000, xStep: 100,
    yLabel: "Скорость коррозии, мм/год (лог. шкала)",
    yMin: 0.001, yMax: 10, yStep: 1,
    note: "Зависимость скорости коррозии Supra 316L/4404 в химически чистой 76% H₃PO₄ от содержания хлоридов при 50 °C и 100 °C.",
    curves: [
      {
        name: "50 °C / 122 °F",
        color: "#0284c7",
        points: [
          { c: 1, t: 0.008 }, { c: 5, t: 0.01 }, { c: 15, t: 0.01 }, { c: 30, t: 0.008 },
          { c: 60, t: 0.008 }, { c: 100, t: 0.011 }, { c: 200, t: 0.024 }, { c: 400, t: 0.1 }, { c: 600, t: 0.3 }
        ]
      },
      {
        name: "100 °C / 212 °F",
        color: "#ea580c",
        points: [
          { c: 5, t: 0.14 }, { c: 15, t: 0.12 }, { c: 30, t: 0.12 }, { c: 60, t: 0.18 },
          { c: 100, t: 0.25 }, { c: 200, t: 0.45 }, { c: 400, t: 1.5 }, { c: 600, t: 5.0 }
        ]
      }
    ]
  },
  {
    id: "phosphoric_fluorides_316l",
    title: "Phosphoric acid (76%) with Fluorides — Supra 316L/4404",
    titleRu: "Фосфорная кислота (76%) с добавками фторидов — Supra 316L/4404",
    medium: "76% H₃PO₄ + F⁻",
    chartType: "corrosion_rate",
    xLabel: "F⁻, масс. %",
    xMin: 0, xMax: 3.0, xStep: 0.5,
    yLabel: "Скорость коррозии, мм/год",
    yMin: 0, yMax: 1.0, yStep: 0.2,
    note: "Зависимость скорости коррозии Supra 316L/4404 в химически чистой 76% H₃PO₄ от содержания фторидов (F⁻) при температурах 20, 40, 60 и 80 °C.",
    curves: [
      {
        name: "20 °C / 68 °F",
        color: "#16a34a",
        points: [
          { c: 1.0, t: 0.01 }, { c: 1.5, t: 0.05 }, { c: 2.0, t: 0.1 }, { c: 2.5, t: 0.15 }
        ]
      },
      {
        name: "40 °C / 104 °F",
        color: "#0284c7",
        points: [
          { c: 0.5, t: 0.09 }, { c: 1.0, t: 0.12 }, { c: 1.5, t: 0.15 }
        ]
      },
      {
        name: "60 °C / 140 °F",
        color: "#ea580c",
        points: [
          { c: 0.2, t: 0.21 }, { c: 0.5, t: 0.26 }, { c: 1.0, t: 0.33 }, { c: 1.5, t: 0.39 }, { c: 2.0, t: 0.46 }
        ]
      },
      {
        name: "80 °C / 176 °F",
        color: "#dc2626",
        points: [
          { c: 0.5, t: 0.42 }, { c: 0.8, t: 0.68 }, { c: 1.0, t: 0.92 }
        ]
      }
    ]
  }
  ,
  {
    id: "lactic_acid",
    title: "Lactic acid (Core 304L, Supra 316L, Supra 444, Ultra 904L, Ti)",
    titleRu: "Молочная кислота (Core 304L, Supra 316L, Supra 444, Ultra 904L, Ti)",
    medium: "C₂H₄(OH)COOH",
    chartType: "isocorrosion",
    xLabel: "Молочная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой молочной кислоте. Кривая для Supra 444/4521, Supra 316L/4404 и Ultra 904L совпадает с кривой кипения.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 105 }, { c: 80, t: 112 }, { c: 90, t: 120 }
    ],
    curves: [
      {
        name: "Core 304L/4307",
        color: "#0284c7",
        points: [
          { c: 10, t: 100 }, { c: 15, t: 90 }, { c: 20, t: 82 }, { c: 30, t: 76 }, { c: 40, t: 75 },
          { c: 50, t: 75 }, { c: 60, t: 78 }, { c: 70, t: 90 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 30, t: 101 }, { c: 38, t: 94 }, { c: 50, t: 94 }, { c: 60, t: 97 }, { c: 70, t: 103 }, { c: 80, t: 110 }
        ]
      },
      {
        name: "Supra 444/4521, Supra 316L/4404 & Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 20, t: 101 }, { c: 40, t: 102 }, { c: 60, t: 105 }, { c: 80, t: 112 }, { c: 90, t: 120 }
        ]
      }
    ]
  },
  {
    id: "phosphoric_acid",
    title: "Phosphoric acid (Core 304L, Supra 316L, Supra 444, Ultra 317L, Ultra 904L, Ti)",
    titleRu: "Фосфорная кислота — чистая (Core 304L, Supra 316L/444, Ultra 317L/904L, Ti)",
    medium: "H₃PO₄",
    chartType: "isocorrosion",
    xLabel: "H₃PO₄, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для нержавеющих сталей и титана в химически чистой фосфорной кислоте. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 106 }, { c: 60, t: 116 }, { c: 70, t: 126 }, { c: 80, t: 140 }
    ],
    curves: [
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 0, t: 100 }, { c: 5, t: 80 }, { c: 10, t: 62 }, { c: 20, t: 44 }, { c: 30, t: 38 },
          { c: 40, t: 34 }, { c: 50, t: 28 }, { c: 55, t: 20 }
        ]
      },
      {
        name: "Core 304L/4307",
        color: "#3b82f6",
        points: [
          { c: 20, t: 102 }, { c: 30, t: 92 }, { c: 40, t: 82 }, { c: 50, t: 74 }, { c: 60, t: 65 },
          { c: 70, t: 56 }, { c: 80, t: 48 }, { c: 85, t: 44 }
        ]
      },
      {
        name: "Supra 444/4521",
        color: "#15803d",
        points: [
          { c: 20, t: 102 }, { c: 40, t: 104 }, { c: 50, t: 96 }, { c: 60, t: 90 },
          { c: 70, t: 84 }, { c: 80, t: 80 }, { c: 85, t: 78 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 20, t: 102 }, { c: 40, t: 106 }, { c: 50, t: 102 }, { c: 60, t: 96 },
          { c: 70, t: 90 }, { c: 80, t: 84 }, { c: 85, t: 81 }
        ]
      },
      {
        name: "Ultra 317L / Ultra 4439",
        color: "#f97316",
        points: [
          { c: 20, t: 102 }, { c: 40, t: 106 }, { c: 50, t: 108 }, { c: 60, t: 104 },
          { c: 70, t: 100 }, { c: 80, t: 96 }, { c: 85, t: 94 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 20, t: 102 }, { c: 40, t: 106 }, { c: 50, t: 108 }, { c: 60, t: 107 },
          { c: 70, t: 105 }, { c: 80, t: 102 }, { c: 85, t: 100 }
        ]
      }
    ]
  },
  {
    id: "oxalic_acid",
    title: "Oxalic acid (Core 304L, Supra 316L, Supra 444, Ultra 317L, Ultra 904L, Ti)",
    titleRu: "Щавелевая кислота (Core 304L, Supra 316L/444, Ultra 317L/904L, Ti)",
    medium: "(COOH)₂",
    chartType: "isocorrosion",
    xLabel: "(COOH)₂, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой щавелевой кислоте. Пунктир — температура кипения, штрих-пунктир — предел растворимости.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 105 }, { c: 60, t: 112 }, { c: 75, t: 120 }
    ],
    solubilityLimit: [
      { c: 9, t: 20 }, { c: 18, t: 40 }, { c: 30, t: 60 }, { c: 44, t: 80 }, { c: 56, t: 100 }
    ],
    curves: [
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 0, t: 50 }, { c: 2, t: 38 }, { c: 4, t: 20 }
        ]
      },
      {
        name: "Core 304L/4307 & Supra 444/4521",
        color: "#3b82f6",
        points: [
          { c: 0, t: 92 }, { c: 3, t: 74 }, { c: 6, t: 64 }, { c: 10, t: 58 }, { c: 15, t: 52 }, { c: 21, t: 44 }
        ]
      },
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0, t: 96 }, { c: 3, t: 88 }, { c: 6, t: 80 }, { c: 10, t: 74 }, { c: 15, t: 71 }, { c: 20, t: 68 }, { c: 28, t: 64 }, { c: 32, t: 61 }
        ]
      },
      {
        name: "Ultra 317L / Ultra 4439",
        color: "#f97316",
        points: [
          { c: 0, t: 98 }, { c: 5, t: 90 }, { c: 10, t: 85 }, { c: 20, t: 80 }, { c: 30, t: 78 }, { c: 38, t: 78 }, { c: 43, t: 73 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 5, t: 100 }, { c: 10, t: 96 }, { c: 20, t: 90 }, { c: 30, t: 85 }, { c: 40, t: 80 }, { c: 45, t: 77 }
        ]
      }
    ]
  },
  {
    id: "nitric_acid",
    title: "Nitric acid (Moda 410S/4000, Core 304L, Supra 316L, Ti)",
    titleRu: "Азотная кислота (Moda 410S, Core 304L, Supra 316L, Ti)",
    medium: "HNO₃",
    chartType: "isocorrosion",
    xLabel: "HNO₃, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 180, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой азотной кислоте. Пунктир — температура кипения при атмосферном давлении.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 104 }, { c: 40, t: 112 }, { c: 60, t: 120 }, { c: 68, t: 121 },
      { c: 80, t: 112 }, { c: 90, t: 98 }, { c: 100, t: 86 }
    ],
    curves: [
      {
        name: "Moda 410S/4000",
        color: "#3b82f6",
        points: [
          { c: 0, t: 24 }, { c: 10, t: 38 }, { c: 20, t: 50 }, { c: 30, t: 60 }, { c: 40, t: 64 },
          { c: 50, t: 62 }, { c: 60, t: 56 }, { c: 70, t: 48 }, { c: 80, t: 38 }, { c: 90, t: 28 }, { c: 98, t: 20 }
        ]
      },
      {
        name: "Core 304L/4307 & Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0, t: 140 }, { c: 10, t: 128 }, { c: 20, t: 118 }, { c: 30, t: 110 }, { c: 40, t: 104 },
          { c: 50, t: 96 }, { c: 60, t: 88 }, { c: 70, t: 78 }, { c: 80, t: 68 }, { c: 90, t: 54 }, { c: 98, t: 40 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 20, t: 104 }, { c: 30, t: 100 }, { c: 40, t: 96 }, { c: 50, t: 92 }, { c: 60, t: 100 },
          { c: 63, t: 140 }, { c: 65, t: 165 }
        ]
      }
    ]
  }
  ,
  {
    id: "hydrochloric_chlorine_ti",
    title: "Hydrochloric acid with Chlorine — Titanium (0–100% HCl)",
    titleRu: "Соляная кислота с хлором — Титан (0–100% HCl)",
    medium: "HCl / HCl + Cl₂",
    chartType: "isocorrosion",
    xLabel: "HCl, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для титана в чистой соляной кислоте (HCl) и соляной кислоте с добавлением хлора (HCl + Cl₂). Пунктир — температура кипения.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 10, t: 105 }, { c: 20, t: 110 }, { c: 25, t: 104 }, { c: 30, t: 92 }, { c: 35, t: 74 }, { c: 38, t: 60 }
    ],
    curves: [
      {
        name: "Titanium — чистая HCl",
        color: "#475569",
        points: [
          { c: 0, t: 100 }, { c: 1, t: 88 }, { c: 2, t: 74 }, { c: 4, t: 54 }, { c: 6, t: 40 }, { c: 8, t: 30 }, { c: 10, t: 20 }
        ]
      },
      {
        name: "Titanium — HCl + Cl₂ (с хлором)",
        color: "#0284c7",
        points: [
          { c: 2, t: 101 }, { c: 8, t: 92 }, { c: 14, t: 76 }, { c: 18, t: 58 }, { c: 22, t: 40 }, { c: 26, t: 20 }
        ]
      }
    ]
  },
  {
    id: "hydrochloric_acid_low",
    title: "Hydrochloric acid (0–10% HCl) — Stainless steels",
    titleRu: "Соляная кислота (0–10% HCl) — Нержавеющие стали",
    medium: "HCl",
    chartType: "isocorrosion",
    xLabel: "HCl, масс. %",
    xMin: 0, xMax: 10, xStep: 2,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 120, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для аустенитных и дуплексных сталей в разбавленной химически чистой соляной кислоте (0–10% HCl).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 2, t: 101 }, { c: 4, t: 102 }, { c: 6, t: 103 }, { c: 8, t: 104 }, { c: 10, t: 105 }
    ],
    curves: [
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0.2, t: 70 }, { c: 0.5, t: 48 }, { c: 1.0, t: 32 }, { c: 1.8, t: 20 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 0.2, t: 94 }, { c: 0.5, t: 62 }, { c: 1.0, t: 44 }, { c: 2.0, t: 30 }, { c: 3.0, t: 20 }
        ]
      },
      {
        name: "Forta DX 2205",
        color: "#15803d",
        points: [
          { c: 0.5, t: 94 }, { c: 1.0, t: 72 }, { c: 1.5, t: 54 }, { c: 2.0, t: 40 }, { c: 2.5, t: 26 }, { c: 2.8, t: 20 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0.2, t: 94 }, { c: 0.5, t: 74 }, { c: 1.0, t: 54 }, { c: 1.5, t: 42 }, { c: 2.0, t: 35 }, { c: 3.0, t: 28 }, { c: 4.5, t: 20 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        points: [
          { c: 0.5, t: 96 }, { c: 1.0, t: 72 }, { c: 1.5, t: 56 }, { c: 2.0, t: 44 }, { c: 2.5, t: 36 }, { c: 3.0, t: 32 }, { c: 4.0, t: 26 }, { c: 5.5, t: 20 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 1.0, t: 98 }, { c: 1.5, t: 82 }, { c: 2.0, t: 64 }, { c: 2.5, t: 50 }, { c: 3.0, t: 38 }, { c: 3.5, t: 30 }, { c: 4.2, t: 20 }
        ]
      },
      {
        name: "Ultra 4565",
        color: "#9333ea",
        points: [
          { c: 1.0, t: 98 }, { c: 2.0, t: 74 }, { c: 3.0, t: 56 }, { c: 4.0, t: 46 }, { c: 5.0, t: 42 }, { c: 6.0, t: 39 }
        ]
      },
      {
        name: "Ultra 654 SMO",
        color: "#be123c",
        points: [
          { c: 1.0, t: 100 }, { c: 2.0, t: 84 }, { c: 3.0, t: 70 }, { c: 4.0, t: 60 }, { c: 5.0, t: 52 }, { c: 6.0, t: 43 }, { c: 7.0, t: 34 }, { c: 8.5, t: 20 }
        ]
      }
    ]
  },
  {
    id: "hydrofluoric_acid_low",
    title: "Hydrofluoric acid (0–10% HF) — Stainless steels",
    titleRu: "Плавиковая кислота (0–10% HF) — Нержавеющие стали",
    medium: "HF",
    chartType: "isocorrosion",
    xLabel: "HF, масс. %",
    xMin: 0, xMax: 10, xStep: 2,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для нержавеющих сталей в разбавленной химически чистой плавиковой кислоте (0–10% HF).",
    curves: [
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 0.1, t: 42 }, { c: 0.3, t: 28 }, { c: 0.5, t: 20 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0.2, t: 72 }, { c: 0.5, t: 46 }, { c: 1.0, t: 32 }, { c: 2.0, t: 23 }, { c: 3.0, t: 20 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        points: [
          { c: 0.2, t: 86 }, { c: 0.5, t: 56 }, { c: 1.0, t: 41 }, { c: 2.0, t: 30 }, { c: 3.0, t: 24 }, { c: 4.0, t: 20 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 0.2, t: 72 }, { c: 0.4, t: 54 }, { c: 0.8, t: 40 }, { c: 1.5, t: 31 }, { c: 2.0, t: 26 }, { c: 2.5, t: 20 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 0.3, t: 92 }, { c: 0.5, t: 70 }, { c: 0.8, t: 54 }, { c: 1.2, t: 46 }, { c: 2.0, t: 36 }, { c: 2.6, t: 28 }, { c: 3.0, t: 20 }
        ]
      },
      {
        name: "Ultra 654 SMO",
        color: "#be123c",
        points: [
          { c: 0.3, t: 98 }, { c: 0.6, t: 82 }, { c: 1.0, t: 68 }, { c: 2.0, t: 54 }, { c: 3.0, t: 44 }, { c: 4.0, t: 39 }, { c: 6.0, t: 31 }, { c: 8.0, t: 26 }, { c: 10.0, t: 20 }
        ]
      }
    ]
  },
  {
    id: "hydrofluoric_acid_high",
    title: "Hydrofluoric acid (0–100% HF) — Carbon steel & Ultra 904L",
    titleRu: "Плавиковая кислота (0–100% HF) — Углеродистая сталь и Ultra 904L",
    medium: "HF",
    chartType: "isocorrosion",
    xLabel: "HF, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год во всём диапазоне концентраций плавиковой кислоты (0–100% HF). Пунктир — температура кипения.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 105 }, { c: 40, t: 110 }, { c: 50, t: 100 }, { c: 60, t: 82 }, { c: 70, t: 66 }, { c: 80, t: 50 }, { c: 90, t: 35 }, { c: 100, t: 20 }
    ],
    curves: [
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0.2, t: 72 }, { c: 1.0, t: 32 }, { c: 3.0, t: 20 }
        ]
      },
      {
        name: "Carbon steel (углеродистая сталь)",
        color: "#1e293b",
        points: [
          { c: 62, t: 20 }, { c: 64, t: 32 }, { c: 68, t: 41 }, { c: 74, t: 48 }, { c: 79, t: 52 }
        ]
      }
    ]
  }
  ,
  {
    id: "acetic_acid",
    title: "Acetic acid (Core 304L, Supra 316L/444, Forta SDX 2507, Ti)",
    titleRu: "Уксусная кислота (Core 304L, Supra 316L/444, Forta SDX 2507, Ti)",
    medium: "CH₃COOH",
    chartType: "isocorrosion",
    xLabel: "CH₃COOH, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой уксусной кислоте. Заштрихованная область выше 80% — риск локальной коррозии для Core 304L/4307. Кривая для Supra 444/316L, Forta SDX 2507 и Ti совпадает с линией кипения.",
    sccZone: [
      { c: 80, t: 94 }, { c: 82, t: 82 }, { c: 88, t: 74 }, { c: 96, t: 74 }, { c: 99, t: 84 }, { c: 99, t: 116 }, { c: 90, t: 109 }, { c: 80, t: 105 }
    ],
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 100.5 }, { c: 40, t: 101.5 }, { c: 60, t: 103 }, { c: 80, t: 105 }, { c: 90, t: 109 }, { c: 100, t: 118 }
    ],
    curves: [
      {
        name: "Core 304L/4307",
        color: "#0284c7",
        points: [
          { c: 10, t: 100 }, { c: 13, t: 94 }, { c: 40, t: 94 }, { c: 80, t: 94 },
          { c: 82, t: 82 }, { c: 88, t: 74 }, { c: 96, t: 74 }, { c: 99, t: 84 }
        ]
      },
      {
        name: "Supra 444/4521, Supra 316L/4404, Forta SDX 2507 & Ti",
        color: "#16a34a",
        points: [
          { c: 0, t: 100 }, { c: 20, t: 100.5 }, { c: 40, t: 101.5 }, { c: 60, t: 103 }, { c: 80, t: 105 }, { c: 90, t: 109 }, { c: 100, t: 118 }
        ]
      }
    ]
  },
  {
    id: "citric_acid",
    title: "Citric acid (Core 304L, Supra 316L, Supra 444)",
    titleRu: "Лимонная кислота (Core 304L, Supra 316L, Supra 444)",
    medium: "C₃H₄(OH)(COOH)₃",
    chartType: "isocorrosion",
    xLabel: "Лимонная кислота, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой лимонной кислоте. Пунктир — температура кипения, штрих-пунктир — предел растворимости.",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 100.5 }, { c: 40, t: 101.5 }, { c: 60, t: 103.5 }, { c: 80, t: 110 }, { c: 90, t: 120 }
    ],
    solubilityLimit: [
      { c: 62, t: 20 }, { c: 70, t: 45 }, { c: 78, t: 70 }, { c: 88, t: 96 }, { c: 100, t: 118 }
    ],
    curves: [
      {
        name: "Core 304L/4307",
        color: "#0284c7",
        points: [
          { c: 17, t: 100 }, { c: 23, t: 86 }, { c: 28, t: 80 }, { c: 50, t: 80 }, { c: 74, t: 79 }, { c: 81, t: 74 }
        ]
      },
      {
        name: "Supra 316L/4404 & Supra 444/4521",
        color: "#16a34a",
        points: [
          { c: 72, t: 106 }, { c: 80, t: 101 }, { c: 89, t: 96 }
        ]
      }
    ]
  },
  {
    id: "chromic_acid",
    title: "Chromium trioxide / Chromic acid (Carbon steel, Core 304L, Ti)",
    titleRu: "Хромовый ангидрид / Хромовая кислота (CS, Core 304L, Ti)",
    medium: "CrO₃",
    chartType: "isocorrosion",
    xLabel: "CrO₃, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой хромовой кислоте. Легирование молибденом снижает стойкость в CrO₃ (Supra 316L хуже, чем Core 304L).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 101.5 }, { c: 40, t: 104 }, { c: 60, t: 112 }, { c: 75, t: 126 }
    ],
    curves: [
      {
        name: "Carbon steel (углеродистая сталь)",
        color: "#64748b",
        points: [
          { c: 8, t: 54 }, { c: 15, t: 42 }, { c: 22, t: 31 }, { c: 30, t: 26 }, { c: 40, t: 20 }
        ]
      },
      {
        name: "Core 304L/4307",
        color: "#0284c7",
        points: [
          { c: 0, t: 88 }, { c: 10, t: 72 }, { c: 20, t: 56 }, { c: 30, t: 40 }, { c: 35, t: 32 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 10, t: 101 }, { c: 30, t: 103 }, { c: 50, t: 107 }, { c: 65, t: 113 }
        ]
      }
    ]
  }
  ,
  {
    id: "fluosilicic_acid",
    title: "Fluosilicic acid (Supra 316L, Forta DX 2304/2205/2507, Ultra 904L/254/654)",
    titleRu: "Кремнефтористоводородная кислота (H₂SiF₆)",
    medium: "H₂SiF₆",
    chartType: "isocorrosion",
    xLabel: "H₂SiF₆, масс. %",
    xMin: 0, xMax: 35, xStep: 5,
    yLabel: "Температура, °C",
    yMin: 20, yMax: 100, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год в химически чистой кремнефтористоводородной кислоте (H₂SiF₆).",
    curves: [
      {
        name: "Supra 316L/4404",
        color: "#0284c7",
        points: [
          { c: 1, t: 36 }, { c: 2, t: 28 }, { c: 4, t: 20 }
        ]
      },
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 1, t: 62 }, { c: 2, t: 46 }, { c: 4, t: 36 }, { c: 6, t: 30 }, { c: 10, t: 23 }, { c: 12, t: 20 }
        ]
      },
      {
        name: "Forta DX 2205",
        color: "#15803d",
        points: [
          { c: 1, t: 74 }, { c: 2, t: 54 }, { c: 4, t: 38 }, { c: 8, t: 29 }, { c: 12, t: 23 }, { c: 14, t: 20 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 1, t: 76 }, { c: 3, t: 54 }, { c: 6, t: 42 }, { c: 10, t: 36 }, { c: 15, t: 32 }, { c: 20, t: 29 }, { c: 25, t: 26 }, { c: 30, t: 23 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 1, t: 82 }, { c: 3, t: 62 }, { c: 6, t: 50 }, { c: 10, t: 42 }, { c: 15, t: 37 }, { c: 20, t: 34 }, { c: 25, t: 31 }, { c: 30, t: 28 }
        ]
      },
      {
        name: "Ultra 254 SMO",
        color: "#dc2626",
        points: [
          { c: 1, t: 84 }, { c: 3, t: 66 }, { c: 6, t: 56 }, { c: 10, t: 52 }, { c: 15, t: 49 }, { c: 20, t: 47 }, { c: 25, t: 45 }, { c: 30, t: 43 }
        ]
      },
      {
        name: "Ultra 654 SMO",
        color: "#be123c",
        points: [
          { c: 1, t: 86 }, { c: 3, t: 68 }, { c: 6, t: 59 }, { c: 10, t: 55 }, { c: 15, t: 52 }, { c: 20, t: 50 }, { c: 25, t: 48 }, { c: 30, t: 46 }
        ]
      }
    ]
  },
  {
    id: "formic_acid_austenitic",
    title: "Formic acid — Austenitic & Ferritic stainless steels",
    titleRu: "Муравьиная кислота — Аустенитные и ферритные стали",
    medium: "HCOOH",
    chartType: "isocorrosion",
    xLabel: "HCOOH, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 40, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для аустенитных и ферритных сталей в химически чистой муравьиной кислоте. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 104 }, { c: 60, t: 106 }, { c: 80, t: 107 }, { c: 100, t: 101 }
    ],
    curves: [
      {
        name: "Core 304L/4307",
        color: "#3b82f6",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 74 }, { c: 20, t: 54 }, { c: 30, t: 42 }, { c: 50, t: 42 },
          { c: 70, t: 42 }, { c: 80, t: 44 }, { c: 90, t: 52 }, { c: 95, t: 66 }, { c: 98, t: 88 }
        ]
      },
      {
        name: "Supra 316L/4404 & Supra 444/4521",
        color: "#0284c7",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 86 }, { c: 20, t: 78 }, { c: 30, t: 76 }, { c: 50, t: 76 },
          { c: 70, t: 76 }, { c: 80, t: 78 }, { c: 90, t: 84 }, { c: 95, t: 91 }, { c: 98, t: 97 }
        ]
      },
      {
        name: "Ultra 904L",
        color: "#ea580c",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 101 }, { c: 20, t: 98 }, { c: 30, t: 95 }, { c: 50, t: 93 },
          { c: 70, t: 93 }, { c: 80, t: 95 }, { c: 90, t: 98 }, { c: 98, t: 101 }
        ]
      }
    ]
  },
  {
    id: "formic_acid_duplex",
    title: "Formic acid — Duplex stainless steels & Titanium",
    titleRu: "Муравьиная кислота — Дуплексные стали и Титан",
    medium: "HCOOH",
    chartType: "isocorrosion",
    xLabel: "HCOOH, масс. %",
    xMin: 0, xMax: 100, xStep: 20,
    yLabel: "Температура, °C",
    yMin: 40, yMax: 140, yStep: 20,
    note: "Изокоррозионные кривые 0.1 мм/год для дуплексных сталей Forta и титана в химически чистой муравьиной кислоте. Пунктир — температура кипения (BP).",
    boilingPoint: [
      { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 104 }, { c: 60, t: 106 }, { c: 80, t: 107 }, { c: 100, t: 101 }
    ],
    curves: [
      {
        name: "Forta DX 2304",
        color: "#10b981",
        points: [
          { c: 0, t: 100 }, { c: 10, t: 96 }, { c: 20, t: 92 }, { c: 40, t: 90 }, { c: 60, t: 90 },
          { c: 80, t: 92 }, { c: 90, t: 95 }, { c: 98, t: 98 }
        ]
      },
      {
        name: "Forta SDX 2507",
        color: "#065f46",
        points: [
          { c: 0, t: 100 }, { c: 20, t: 102 }, { c: 40, t: 104 }, { c: 60, t: 106 }, { c: 80, t: 107 }, { c: 100, t: 101 }
        ]
      },
      {
        name: "Ti (Titanium)",
        color: "#475569",
        points: [
          { c: 20, t: 102 }, { c: 30, t: 88 }, { c: 40, t: 81 }, { c: 50, t: 82 }, { c: 60, t: 89 },
          { c: 70, t: 95 }, { c: 80, t: 98 }, { c: 90, t: 94 }, { c: 98, t: 88 }
        ]
      }
    ]
  }
];
