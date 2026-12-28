'use client';

import type { ReactNode } from 'react';
import type { EbatRow } from '@/lib/ebatlama-utils';

interface EbatTableProps {
  rows: EbatRow[];
  onRowClick?: (index: number) => void;
  renderActions?: (index: number, row: EbatRow) => ReactNode;
}

export default function EbatTable({ rows, onRowClick, renderActions }: EbatTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b border-hairline bg-stoneBg font-mono text-[10px] uppercase tracking-wider text-warmGray">
            <th className="border-r border-hairline px-3 py-2.5 text-center">No</th>
            <th className="border-r border-hairline px-3 py-2.5 text-right">Boy (mm)</th>
            <th className="border-r border-hairline px-3 py-2.5 text-right">En (mm)</th>
            <th className="border-r border-hairline px-3 py-2.5 text-center">Adet</th>
            <th className="border-r border-hairline px-3 py-2.5 text-center">Boy 1</th>
            <th className="border-r border-hairline px-3 py-2.5 text-center">Boy 2</th>
            <th className="border-r border-hairline px-3 py-2.5 text-center">En 1</th>
            <th className="border-r border-hairline px-3 py-2.5 text-center">En 2</th>
            {renderActions && <th className="px-3 py-2.5 text-center">İşlem</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr
              key={idx}
              onClick={onRowClick ? () => onRowClick(idx) : undefined}
              className={`border-b border-hairline last:border-b-0 ${
                onRowClick ? 'cursor-pointer hover:bg-stoneBg/70' : ''
              }`}
            >
              <td className="border-r border-hairline px-3 py-2 text-center font-mono text-warmGray">
                {idx + 1}
              </td>
              <td className="border-r border-hairline px-3 py-2 text-right font-mono">{r.boy1}</td>
              <td className="border-r border-hairline px-3 py-2 text-right font-mono">{r.en1}</td>
              <td className="border-r border-hairline px-3 py-2 text-center font-mono font-semibold">
                {r.adet}
              </td>
              <td className="border-r border-hairline px-3 py-2 text-center font-mono font-bold text-oak">
                {r.pvcBoy1 ? 'X' : ''}
              </td>
              <td className="border-r border-hairline px-3 py-2 text-center font-mono font-bold text-oak">
                {r.pvcBoy2 ? 'X' : ''}
              </td>
              <td className="border-r border-hairline px-3 py-2 text-center font-mono font-bold text-oak">
                {r.pvcEn1 ? 'X' : ''}
              </td>
              <td className="border-r border-hairline px-3 py-2 text-center font-mono font-bold text-oak">
                {r.pvcEn2 ? 'X' : ''}
              </td>
              {renderActions && (
                <td
                  className="px-3 py-2 text-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {renderActions(idx, r)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
