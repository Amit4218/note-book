"use client";

import { useNotebook } from "@/lib/notebook-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronUp,
  ChevronDown,
  Copy,
  Trash2,
  MoreVertical,
} from "lucide-react";

interface CellToolbarProps {
  cellId: string;
}

export default function CellToolbar({ cellId }: CellToolbarProps) {
  const {
    moveCell,
    duplicateCell,
    deleteCell,
    changeCellType,
    getCellIndex,
    notebook,
  } = useNotebook();

  const cellIndex = getCellIndex(cellId);
  const currentCell = notebook.cells[cellIndex];

  const canMoveUp = cellIndex > 0;
  const canMoveDown = cellIndex < notebook.cells.length - 1;

  return (
    <div className="flex items-center gap-1 px-4 py-2  border-t border-gray-200 dark:border-gray-700  hover:opacity-100 transition-opacity">
      <Button
        size="sm"
        variant="ghost"
        onClick={() => moveCell(cellId, "up")}
        disabled={!canMoveUp}
        className="h-6 w-6 p-0"
        title="Move cell up"
      >
        <ChevronUp size={14} />
      </Button>

      <Button
        size="sm"
        variant="ghost"
        onClick={() => moveCell(cellId, "down")}
        disabled={!canMoveDown}
        className="h-6 w-6 p-0"
        title="Move cell down"
      >
        <ChevronDown size={14} />
      </Button>

      <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1" />

      <Button
        size="sm"
        variant="ghost"
        onClick={() => duplicateCell(cellId)}
        className="h-6 w-6 p-0"
        title="Duplicate cell"
      >
        <Copy size={14} />
      </Button>

      <Button
        size="sm"
        variant="ghost"
        onClick={() => deleteCell(cellId)}
        className="h-6 w-6 p-0 hover:text-red-600 dark:hover:text-red-400"
        title="Delete cell"
      >
        <Trash2 size={14} />
      </Button>

      <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0"
            title="Cell type"
          >
            <MoreVertical size={14} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem
            onClick={() => changeCellType(cellId, "code")}
            className={
              currentCell?.type === "code" ? "bg-blue-100 dark:bg-blue-900" : ""
            }
          >
            Code
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => changeCellType(cellId, "markdown")}
            className={
              currentCell?.type === "markdown"
                ? "bg-blue-100 dark:bg-blue-900"
                : ""
            }
          >
            Markdown
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => changeCellType(cellId, "raw")}
            className={
              currentCell?.type === "raw" ? "bg-blue-100 dark:bg-blue-900" : ""
            }
          >
            Raw
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
