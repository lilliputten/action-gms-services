import { ReactElement } from 'react';

export function Cell({ element }: { element: ReactElement; no: number }) {
  return <td className="cell">{element}</td>;
}
