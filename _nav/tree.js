/*
 * Дерево сторінок репо. Єдине місце, де перелічені сторінки.
 *
 * Гілка:    { branch: "Назва", pages: [ сторінка, ... ] }
 * Сторінка: { title: "Назва", path: "тека/файл.html", children: [ сторінка, ... ] }
 *
 * path рахується від кореня репо. children необов’язкові (наприклад, стани екрана
 * або розділи сторінки через #якір). У дереві лише сторінки, які вже є; порожніх гілок не буває.
 */
window.NAV_TREE = [
  {
    branch: "Проєкт",
    pages: [
      { title: "Старт", path: "index.html" }
    ]
  },
  {
    branch: "Ресерч",
    pages: [
      {
        title: "Дослідження",
        path: "research/research.html",
        children: [
          { title: "Звідки дані", path: "research/research.html#dzherela" },
          { title: "Конкуренти", path: "research/research.html#konkurenty" },
          { title: "Бенчмарк", path: "research/research.html#benchmark" },
          { title: "Патерни", path: "research/research.html#paterny" },
          { title: "Висновки", path: "research/research.html#vysnovky" }
        ]
      }
    ]
  }
];
