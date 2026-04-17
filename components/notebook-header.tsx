'use client'

import React, { useState, useEffect } from 'react'
import { useNotebook } from '@/lib/notebook-context'
import { Button } from '@/components/ui/button'
import { useTheme } from 'next-themes'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Save, MoreVertical, Moon, Sun, Trash2, RotateCcw } from 'lucide-react'

export default function NotebookHeader() {
  const { notebook, setNotebookName, clearOutputs } = useNotebook()
  const { theme, setTheme } = useTheme()
  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState(notebook.name)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSaveName = () => {
    if (tempName.trim()) {
      setNotebookName(tempName)
      setIsEditingName(false)
    }
  }

  const getKernelStatusColor = () => {
    switch (notebook.kernelStatus) {
      case 'idle':
        return 'bg-green-500'
      case 'busy':
        return 'bg-orange-500'
      case 'dead':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${getKernelStatusColor()} animate-pulse`} />
            <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
              {notebook.kernelStatus}
            </span>
          </div>

          {isEditingName ? (
            <input
              autoFocus
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onBlur={handleSaveName}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveName()
              }}
              className="px-2 py-1 text-lg font-semibold bg-white dark:bg-gray-700 text-foreground border border-blue-500 rounded focus:outline-none"
            />
          ) : (
            <h1
              onClick={() => setIsEditingName(true)}
              className="text-lg font-semibold text-foreground cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {notebook.name}
            </h1>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mounted && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="ghost">
                <MoreVertical size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => console.log('Save notebook')}>
                <Save className="mr-2 h-4 w-4" />
                Save Notebook
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={clearOutputs}>
                <Trash2 className="mr-2 h-4 w-4" />
                Clear All Outputs
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => window.location.reload()}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Restart Kernel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
