import { TDataItem } from './TDataItem';
import { TDatasetId } from './TDatasetId';

export interface TDataset {
  id: TDatasetId;
  title: string;
  items: TDataItem[];
}
