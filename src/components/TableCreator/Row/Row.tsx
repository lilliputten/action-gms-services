import React from 'react';
import classNames from 'classnames';

import { isDev } from '@/config';
import { TDataItem } from '@/datasets/types';

import { Cell } from './Cell';

interface TRowProps {
  item: TDataItem;
  setActiveItem: (setItem: TDataItem, isActive: boolean) => void;
  // windowWidth: number;
}

export function Row({ item, setActiveItem }: TRowProps) {
  const { isActive } = item;
  const [rowHovered, setRowHovered] = React.useState<boolean>(false);

  // const [enabled, setEnabled] = React.useState<boolean>(false);

  function handleHover(value: boolean) {
    setRowHovered(value);
  }

  function handleActive(value: boolean) {
    setActiveItem(item, value);
  }

  function handleClick() {
    // setEnabled(!isActive);
    handleActive(!isActive);
  }

  return (
    <tr
      className={classNames(
        isDev && '__Row', // DEBUG
        'row',
        rowHovered === true && 'row_hovered',
        isActive && 'row_selected',
        // enabled && 'row_enabled',
        // windowWidth <= 500 && 'row_mobile',
      )}
      onClick={handleClick}
      onMouseEnter={() => setRowHovered(true)}
      onMouseLeave={() => setRowHovered(false)}
    >
      <td className="cell cell-checkpoint">
        <p>✓</p>
        {/*
        <Checkpoint onHover={handleHover} onActive={handleActive} />
        */}
      </td>
      {item.columns.map((item, key: number) => (
        <Cell key={key} element={item} no={key} />
      ))}
    </tr>
  );
}
