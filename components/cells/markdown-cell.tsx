'use client'

import React, { useState } from 'react'
import { useNotebook, type Cell } from '@/lib/notebook-context'
import CellToolbar from './cell-toolbar'

interface MarkdownCellProps {
  cell: Cell
  isSelected?: boolean
  onSelect?: () => void
}

export default function MarkdownCell({ cell, isSelected, onSelect }: MarkdownCellProps) {
  const { updateCell } = useNotebook()
  const [isEditing, setIsEditing] = useState(false)

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateCell(cell.id, { source: e.target.value })
  }

  const renderMarkdown = (text: string) => {
    // Simple markdown rendering
    let html = text
    // Headers
    html = html.replace(/^### (.*?)$/gm, '<h3 class="text-lg font-bold mb-2">$1</h3>')
    html = html.replace(/^## (.*?)$/gm, '<h2 class="text-xl font-bold mb-3">$1</h2>')
    html = html.replace(/^# (.*?)$/gm, '<h1 class="text-2xl font-bold mb-4">$1</h1>')
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
    // Inline code
    html = html.replace(/`(.*?)`/g, '<code class="bg-gray-200 dark:bg-gray-800 px-1 rounded font-mono text-sm">$1</code>')
    // Line breaks
    html = html.replace(/\n/g, '<br />')

    return html
  }

  return (
    <div
      className={`border-l-4 transition-colors ${
        isSelected ? 'border-l-blue-500 bg-blue-50 dark:bg-blue-950' : 'border-l-gray-300 dark:border-l-gray-600'
      }`}
      onClick={() => {
        onSelect?.()
        if (!isEditing) setIsEditing(true)
      }}
    >
      {isEditing ? (
        <>
          <textarea
            value={cell.source}
            onChange={handleSourceChange}
            onBlur={() => setIsEditing(false)}
            autoFocus
            className="w-full p-4 font-mono text-sm bg-white dark:bg-gray-900 text-foreground resize-none focus:outline-none border-none min-h-24"
            placeholder="Enter markdown here..."
            spellCheck="false"
          />
          <CellToolbar cellId={cell.id} />
        </>
      ) : (
        <div className="p-4">
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{
              __html: renderMarkdown(cell.source) || '<p class="text-gray-500 dark:text-gray-400 italic">Empty cell</p>',
            }}
          />
          <CellToolbar cellId={cell.id} />
        </div>
      )}
    </div>
  )
}
