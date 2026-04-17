'use client'

import React from 'react'
import { useNotebook, type Cell } from '@/lib/notebook-context'
import CellToolbar from './cell-toolbar'

interface RawCellProps {
  cell: Cell
  isSelected?: boolean
  onSelect?: () => void
}

export default function RawCell({ cell, isSelected, onSelect }: RawCellProps) {
  const { updateCell } = useNotebook()

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateCell(cell.id, { source: e.target.value })
  }

  return (
    <div
      className={`border-l-4 transition-colors ${
        isSelected ? 'border-l-blue-500 bg-blue-50 dark:bg-blue-950' : 'border-l-gray-300 dark:border-l-gray-600'
      }`}
      onClick={onSelect}
    >
      <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
          Raw
        </span>
      </div>

      <textarea
        value={cell.source}
        onChange={handleSourceChange}
        className="w-full p-4 font-mono text-sm bg-white dark:bg-gray-900 text-foreground resize-none focus:outline-none border-none min-h-20"
        placeholder="Enter raw text here..."
        spellCheck="false"
      />

      <CellToolbar cellId={cell.id} />
    </div>
  )
}
