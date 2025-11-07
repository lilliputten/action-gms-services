import { TDataset } from './types/TDataset';
import { TDatasetId } from './types/TDatasetId';

export const datasets: Record<TDatasetId, TDataset> = {
  ['employee-training']: require('./employee-training').default,
  ['medical-waste-and-sanitation']: require('./medical-waste-and-sanitation').default,
  ['medicines-and-medical-products']: require('./medicines-and-medical-products').default,
};
