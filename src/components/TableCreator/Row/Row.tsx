import React from 'react';

import { TDataItem } from '@/datasets/types';

import { Cell } from './Cell';
import { Checkpoint } from './Checkpoint';

interface TRowProps {
  item: TDataItem;
  setActiveItem: (setItem: TDataItem, isActive: boolean) => void;
  windowWidth: number;
}
export function Row({ item, setActiveItem, windowWidth }: TRowProps) {
  const [rowHovered, setRowHovered] = React.useState<boolean>(false);

  const rowClassName = React.useMemo(
    () =>
      [
        // Classes list...
        'row',
        rowHovered === true && 'row_hovered',
        item.isActive && 'row_selected',
        windowWidth <= 500 && 'row_mobile',
      ]
        .filter(Boolean)
        .join(' '),
    [
      // Class dependencies...
      rowHovered,
      item,
      windowWidth,
    ],
  );

  function handleHover(value: boolean) {
    setRowHovered(value);
  }

  function handleActive(value: boolean) {
    setActiveItem(item, value);
  }

  if (windowWidth >= 500) {
    return (
      <tr className={rowClassName}>
        <td>
          <Checkpoint onHover={handleHover} onActive={handleActive} />
        </td>
        {item.columns.map((item, key: number) => (
          <Cell key={key} element={item} no={key} />
        ))}
      </tr>
    );
  } else {
    return (
      <>
        <tr className={rowClassName}>
          <td className="no-border"></td>
          {item.columns.map((item, key: number) => (
            <Cell key={key} element={item} no={key} />
          ))}
        </tr>
        <tr className={rowClassName}>
          <td colSpan={item.columns.length + 1}>
            <Checkpoint onHover={handleHover} onActive={handleActive} />
          </td>
        </tr>
      </>
    );
  }
}
