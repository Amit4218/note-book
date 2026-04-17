'use client'

import React, { useState } from 'react'
import { useNotebook } from '@/lib/notebook-context'
import CodeCell from './cells/code-cell'
import MarkdownCell from './cells/markdown-cell'
import RawCell from './cells/raw-cell'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function NotebookCells() {
  const { notebook, addCell } = useNotebook()
  const [selectedCellId, setSelectedCellId] = useState<string | null>(null)

  const handleAddCell = (index: number) => {
    addCell('code', index)
  }

  return (
    <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {notebook.cells.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No cells yet</p>
            <Button onClick={() => addCell('code')} className="gap-2">
              <Plus size={16} />
              Add Cell
            </Button>
          </div>
        ) : (
          <div className="space-y-1">
            {notebook.cells.map((cell, index) => (
              <div key={cell.id}>
                {cell.type === 'code' ? (
                  <CodeCell
                    cell={cell}
                    isSelected={selectedCellId === cell.id}
                    onSelect={() => setSelectedCellId(cell.id)}
                  />
                ) : cell.type === 'markdown' ? (
                  <MarkdownCell
                    cell={cell}
                    isSelected={selectedCellId === cell.id}
                    onSelect={() => setSelectedCellId(cell.id)}
                  />
                ) : (
                  <RawCell
                    cell={cell}
                    isSelected={selectedCellId === cell.id}
                    onSelect={() => setSelectedCellId(cell.id)}
                  />
                )}
                <div className="flex justify-center py-1">
                  <button
                    onClick={() => handleAddCell(index + 1)}
                    className="opacity-0 hover:opacity-100 transition-opacity px-2 py-1 text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <Plus size={14} className="inline mr-1" />
                    Insert Cell Below
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {notebook.cells.length > 0 && (
          <div className="mt-8 text-center">
            <Button onClick={() => addCell('code')} variant="outline" className="gap-2">
              <Plus size={16} />
              Add Cell
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
