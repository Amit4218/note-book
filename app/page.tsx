'use client'

import { NotebookProvider } from '@/lib/notebook-context'
import NotebookHeader from '@/components/notebook-header'
import NotebookSidebar from '@/components/notebook-sidebar'
import NotebookCells from '@/components/notebook-cells'

export default function Home() {
  return (
    <NotebookProvider>
      <div className="flex h-screen bg-background text-foreground overflow-hidden">
        {/* Sidebar */}
        <NotebookSidebar />

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <NotebookHeader />

          {/* Cells area */}
          <NotebookCells />
        </div>
      </div>
    </NotebookProvider>
  )
}
