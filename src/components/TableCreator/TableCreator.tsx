import './TableCreator.scss';

import React from 'react';
import cn from 'classnames';

import { isDev } from '@/config';
import { columnTitles, showTableHeader, TDataItem } from '@/datasets/types';
import { TDataset } from '@/datasets/types/TDataset';

import { DownloadPdfFile } from '../DownloadPdfFile';
import { Row } from './Row';

interface TTableCreatorProps {
  dataset: TDataset;
}

export function TableCreator({ dataset }: TTableCreatorProps) {
  const [items, setItems] = React.useState<TDataset['items']>([...dataset.items]);
  const { title } = dataset;
  const [windowWidth, setWindowWidth] = React.useState<number>(window.screen.width);

  // Update window size
  React.useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Effect: Update window title
  React.useEffect(() => {
    window.document.title = title;
  }, [title]);

  const setActiveItem = (setItem: TDataItem, isActive: boolean) => {
    setItems((items) => {
      return items.map((item) => {
        if (item === setItem) {
          return { ...item, isActive: isActive };
        }
        return item;
      });
    });
  };

  return (
    <div
      className={cn(
        isDev && '__TableCreator', // DEBUG
        'table-creator',
      )}
    >
      <table>
        {showTableHeader && (
          <thead>
            <tr className="row">
              <th></th>
              {columnTitles.map((columnTitle, idx) => (
                <th key={`column-${idx}`}>{columnTitle}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {items.map((dataRow, key) => (
            <Row key={key} item={dataRow} setActiveItem={setActiveItem} windowWidth={windowWidth} />
          ))}
        </tbody>
      </table>
      <DownloadPdfFile header={title} data={items} />
    </div>
  );
}
