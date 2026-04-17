"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type CellType = "code" | "markdown" | "raw";

export interface Cell {
  id: string;
  type: CellType;
  source: string;
  output?: string;
  executed?: boolean;
  executionCount?: number;
}

export interface Notebook {
  id: string;
  name: string;
  cells: Cell[];
  kernelStatus: "idle" | "busy" | "dead";
  executionCounter: number;
}

interface NotebookContextType {
  notebook: Notebook;
  addCell: (type: CellType, index?: number) => void;
  deleteCell: (id: string) => void;
  updateCell: (id: string, updates: Partial<Cell>) => void;
  moveCell: (id: string, direction: "up" | "down") => void;
  executeCell: (id: string) => void;
  setNotebookName: (name: string) => void;
  duplicateCell: (id: string) => void;
  changeCellType: (id: string, type: CellType) => void;
  clearOutputs: () => void;
  insertCellBelow: (id: string) => void;
  getCellIndex: (id: string) => number;
}

const NotebookContext = createContext<NotebookContextType | undefined>(
  undefined,
);

export const NotebookProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [notebook, setNotebook] = useState<Notebook>(() => {
    // Initialize with sample notebook
    return {
      id: "1",
      name: "Untitled",
      kernelStatus: "idle",
      executionCounter: 0,
      cells: [
        {
          id: "1",
          type: "code",
          source: 'print("Hello, Jupyter!")',
          output: "Hello, Jupyter!",
          executed: true,
          executionCount: 1,
        },
        {
          id: "2",
          type: "markdown",
          source: "# Sample Notebook\n\nThis is a Jupyter Notebook UI clone.",
        },
        {
          id: "3",
          type: "code",
          source: "import numpy as np\nx = np.array([1, 2, 3, 4, 5])\nprint(x)",
        },
      ],
    };
  });

  const generateId = useCallback(() => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }, []);

  const addCell = useCallback(
    (type: CellType, index?: number) => {
      const newCell: Cell = {
        id: generateId(),
        type,
        source: "",
      };

      setNotebook((prev) => {
        const cells = [...prev.cells];
        if (index !== undefined) {
          cells.splice(index, 0, newCell);
        } else {
          cells.push(newCell);
        }
        return { ...prev, cells };
      });
    },
    [generateId],
  );

  const deleteCell = useCallback((id: string) => {
    setNotebook((prev) => ({
      ...prev,
      cells: prev.cells.filter((cell) => cell.id !== id),
    }));
  }, []);

  const updateCell = useCallback((id: string, updates: Partial<Cell>) => {
    setNotebook((prev) => ({
      ...prev,
      cells: prev.cells.map((cell) =>
        cell.id === id ? { ...cell, ...updates } : cell,
      ),
    }));
  }, []);

  const moveCell = useCallback((id: string, direction: "up" | "down") => {
    setNotebook((prev) => {
      const index = prev.cells.findIndex((c) => c.id === id);
      if (
        (direction === "up" && index === 0) ||
        (direction === "down" && index === prev.cells.length - 1)
      ) {
        return prev;
      }

      const cells = [...prev.cells];
      const newIndex = direction === "up" ? index - 1 : index + 1;
      [cells[index], cells[newIndex]] = [cells[newIndex], cells[index]];

      return { ...prev, cells };
    });
  }, []);

  const duplicateCell = useCallback(
    (id: string) => {
      setNotebook((prev) => {
        const cellIndex = prev.cells.findIndex((c) => c.id === id);
        if (cellIndex === -1) return prev;

        const cellToDuplicate = prev.cells[cellIndex];
        const newCell: Cell = {
          ...cellToDuplicate,
          id: generateId(),
        };

        const cells = [...prev.cells];
        cells.splice(cellIndex + 1, 0, newCell);

        return { ...prev, cells };
      });
    },
    [generateId],
  );

  const changeCellType = useCallback((id: string, type: CellType) => {
    setNotebook((prev) => ({
      ...prev,
      cells: prev.cells.map((cell) =>
        cell.id === id
          ? { ...cell, type, output: undefined, executed: false }
          : cell,
      ),
    }));
  }, []);

  const executeCell = useCallback((id: string) => {
    setNotebook((prev) => {
      const counter = prev.executionCounter + 1;
      return {
        ...prev,
        executionCounter: counter,
        kernelStatus: "busy",
        cells: prev.cells.map((cell) => {
          if (cell.id === id && cell.type === "code") {
            // Simulate execution
            return {
              ...cell,
              executed: true,
              executionCount: counter,
              output: `Output from cell execution [${counter}]`,
            };
          }
          return cell;
        }),
      };
    });

    // Simulate kernel becoming idle after execution
    setTimeout(() => {
      setNotebook((prev) => ({
        ...prev,
        kernelStatus: "idle",
      }));
    }, 500);
  }, []);

  const setNotebookName = useCallback((name: string) => {
    setNotebook((prev) => ({ ...prev, name }));
  }, []);

  const clearOutputs = useCallback(() => {
    setNotebook((prev) => ({
      ...prev,
      cells: prev.cells.map((cell) => ({
        ...cell,
        output: undefined,
        executed: false,
      })),
    }));
  }, []);

  const insertCellBelow = useCallback(
    (id: string) => {
      const index = notebook.cells.findIndex((c) => c.id === id);
      if (index !== -1) {
        addCell("code", index + 1);
      }
    },
    [notebook.cells, addCell],
  );

  const getCellIndex = useCallback(
    (id: string) => {
      return notebook.cells.findIndex((c) => c.id === id);
    },
    [notebook.cells],
  );

  const value: NotebookContextType = {
    notebook,
    addCell,
    deleteCell,
    updateCell,
    moveCell,
    executeCell,
    setNotebookName,
    duplicateCell,
    changeCellType,
    clearOutputs,
    insertCellBelow,
    getCellIndex,
  };

  return (
    <NotebookContext.Provider value={value}>
      {children}
    </NotebookContext.Provider>
  );
};

export const useNotebook = () => {
  const context = useContext(NotebookContext);
  if (context === undefined) {
    throw new Error("useNotebook must be used within NotebookProvider");
  }
  return context;
};
