export const dataSetIds = [
  'employee-training', // Обучение сотрудников
  'medical-waste-and-sanitation', // Медотходы и санэпидрежим
  'medicines-and-medical-products', // Лекарства и медизделия
] as const;

export type TDatasetId = (typeof dataSetIds)[number];
export const defaultDatasetId: TDatasetId = dataSetIds[0];
