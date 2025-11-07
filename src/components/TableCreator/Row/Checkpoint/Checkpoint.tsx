import React, { useState } from 'react';

import './Checkpoint.scss';

export function Checkpoint({ onHover, onActive }: { onHover: any; onActive: any }) {
  const [enabled, setEnabled] = useState<boolean>(false);

  const className = React.useMemo(
    () =>
      [
        // Classes list...
        'checkpoint',
        enabled && 'checkpoint_enabled',
      ]
        .filter(Boolean)
        .join(' '),
    [enabled],
  );

  function handleClick() {
    setEnabled(!enabled);
    onActive(!enabled);
  }

  return (
    <button
      className={className}
      onClick={handleClick}
      onMouseEnter={() => {
        onHover(true);
      }}
      onMouseLeave={() => {
        onHover(false);
      }}
    >
      {enabled === true ? (
        <p className="checkpoint__title">&#10003;</p>
      ) : (
        <p className="checkpoint__title">+</p>
      )}
    </button>
  );
}
