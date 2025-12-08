import React from 'react';

import { TableCreator } from '@/components/TableCreator/TableCreator';
import appContext from '@/context/appContext';
import { datasets } from '@/datasets';
import { dataSetIds, defaultDatasetId, TDatasetId } from '@/datasets/types/TDatasetId';

import { versionInfo } from './config';
import { TDataset } from './datasets/types/TDataset';

declare global {
  var DATASET: TDatasetId | undefined;
}

function App() {
  const contextValue = {};

  const datasetId = React.useMemo<TDatasetId>(() => {
    let datasetId = defaultDatasetId;
    const { location } = window;
    if (window.DATASET && dataSetIds.includes(window.DATASET)) {
      datasetId = window.DATASET;
    }
    if (location.search) {
      const search = location.search.substring(1) as TDatasetId;
      if (search && dataSetIds.includes(search)) {
        datasetId = search;
      }
    }
    console.log('[App] action-gms-services', versionInfo, '/ dataset:', datasetId);
    return datasetId;
  }, []);

  const dataset: TDataset = datasets[datasetId];

  return (
    <div className="main">
      <div className="view">
        <appContext.Provider value={contextValue}>
          <TableCreator dataset={dataset} />
        </appContext.Provider>
      </div>
    </div>
  );
}

export default App;
