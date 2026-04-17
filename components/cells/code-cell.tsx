"use client";

import React, { useState } from "react";
import { useNotebook, type Cell } from "@/lib/notebook-context";
import { Button } from "@/components/ui/button";
import { ChevronDown, Play } from "lucide-react";
import CellToolbar from "./cell-toolbar";
import Editor from "@monaco-editor/react";

interface CodeCellProps {
  cell: Cell;
  isSelected?: boolean;
  onSelect?: () => void;
}

export default function CodeCell({
  cell,
  isSelected,
  onSelect,
}: CodeCellProps) {
  const { updateCell, executeCell } = useNotebook();
  const [isExpanded, setIsExpanded] = useState(true);

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateCell(cell.id, { source: e.target.value });
  };

  return (
    <div
      className={`border-l-4 transition-colors ${
        isSelected
          ? "border-l-blue-500 bg-blue-50 dark:bg-blue-950"
          : "border-l-gray-300 dark:border-l-gray-600"
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="text-sm font-mono text-gray-600 dark:text-gray-400 w-12 text-right">
          {cell.executionCount ? `[${cell.executionCount}]` : "[ ]"}
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
        >
          <ChevronDown
            size={16}
            className={`transition-transform ${!isExpanded ? "-rotate-90" : ""}`}
          />
        </button>
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
          In
        </span>
      </div>

      {isExpanded && (
        <>
          <div className="relative">
            <Editor
              className="w-full p-4 font-mono text-sm bg-white dark:bg-gray-900 text-foreground resize-none focus:outline-none border-none min-h-24"
              height="200px"
              language="python"
              value={cell.source}
              onChange={(value) => {
                updateCell(cell.id, { source: value || "" });
              }}
              theme="vs-dark" // or dynamically switch
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "monospace",
                wordWrap: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 12, bottom: 12 },
                lineNumbers: "on",
                glyphMargin: false,
                folding: false,
                renderLineHighlight: "line",
              }}
            />
          </div>

          <div className="px-4 py-2 flex gap-2 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <Button
              size="sm"
              onClick={() => executeCell(cell.id)}
              className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Play size={14} />
              Run Cell
            </Button>
          </div>

          {cell.output && (
            <div className="border-t border-gray-200 dark:border-gray-700">
              <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800">
                <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase mb-2">
                  Out
                </div>
                <pre className="bg-white dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700 text-sm font-mono text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {cell.output}
                </pre>
              </div>
            </div>
          )}
        </>
      )}

      <CellToolbar cellId={cell.id} />
    </div>
  );
}
