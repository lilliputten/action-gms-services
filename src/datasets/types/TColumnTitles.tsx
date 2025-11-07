export const columnTitles = [
  // Column title texts
  'Пункт для выбора',
  // 'Документ',
  // 'Что изменилось',
  // 'Для кого актуально',
] as const;

export type TColumnTitle = (typeof columnTitles)[number];
export const defaultColumnTitle: TColumnTitle = columnTitles[0];

/** Do show a table header or not? */
export const showTableHeader = false;
