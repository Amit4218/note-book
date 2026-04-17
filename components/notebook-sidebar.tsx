"use client";

import React, { useState } from "react";
import { useNotebook } from "@/lib/notebook-context";
import { Button } from "@/components/ui/button";
import { FileText, Plus, ChevronRight } from "lucide-react";

export default function NotebookSidebar() {
  const { notebook, addCell } = useNotebook();
  const [isOpen, setIsOpen] = useState(true);

  const cellCounts = {
    code: notebook.cells.filter((c) => c.type === "code").length,
    markdown: notebook.cells.filter((c) => c.type === "markdown").length,
    raw: notebook.cells.filter((c) => c.type === "raw").length,
  };

  return (
    <>
      {/* Toggle button for mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700"
      >
        <ChevronRight
          size={20}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "w-64" : "w-0"
        } transition-all duration-300 bg-sidebar dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden lg:w-64 lg:relative`}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            <FileText size={20} />
            Notebooks
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {/* Current Notebook */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase mb-3">
              Current Notebook
            </h3>
            <div className="p-3 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
              <p className="font-medium text-sm text-foreground truncate">
                {notebook.name}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {notebook.cells.length} cells
              </p>
            </div>
          </div>

          {/* Cell Statistics */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase mb-3">
              Statistics
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Code cells
                </span>
                <span className="font-semibold text-foreground">
                  {cellCounts.code}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Markdown cells
                </span>
                <span className="font-semibold text-foreground">
                  {cellCounts.markdown}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Raw cells
                </span>
                <span className="font-semibold text-foreground">
                  {cellCounts.raw}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Button
                onClick={() => addCell("code")}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Plus size={14} />
                New File
              </Button>
              <Button
                onClick={() => addCell("code")}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Plus size={14} />
                Code Cell
              </Button>
              <Button
                onClick={() => addCell("markdown")}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Plus size={14} />
                Markdown Cell
              </Button>
              <Button
                onClick={() => addCell("raw")}
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Plus size={14} />
                Raw Cell
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
            Jupyter Notebook Clone v1.0
          </p>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
