import React from 'react';

export interface TDataItem {
  columns: Array<React.ReactElement>;
  strings: string[];
  isActive?: boolean;
}
