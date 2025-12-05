import { useState, useEffect, useCallback } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Volume2, Upload } from 'lucide-react';
import Header from '@/components/Header';
import { speak } from '@/lib/speech';
import * as XLSX from 'xlsx';

interface CellData {
  value: string;
  rowSpan: number;
  colSpan: number;
  skip?: boolean;
}

interface TableProps {
  onBack: () => void;
}

const Table = ({ onBack }: TableProps) => {
  const [selectedRow, setSelectedRow] = useState(0);
  const [selectedCol, setSelectedCol] = useState(0);
  const [table, setTable] = useState<CellData[][]>([]);

  /* --- Subir y procesar archivo Excel respetando celdas combinadas --- */
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Usamos arrayBuffer (mejor tipado que FileReader)
    try {
      const arrayBuffer = await file.arrayBuffer();
      // 'array' type acepta ArrayBuffer
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      // parsed es any[][] (filas x columnas)
      const parsed: any[][] = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        raw: false,
        defval: '',
      });

      if (!parsed || parsed.length === 0) {
        speak('Archivo vacío');
        return;
      }

      const merges = (sheet['!merges'] as any[]) || [];
      const rows = parsed.length;
      const cols = parsed.reduce((m, r) => Math.max(m, (Array.isArray(r) ? r.length : 0)), 0);

      // Inicializar tabla con objetos tipados
      const formatted: CellData[][] = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({ value: '', rowSpan: 1, colSpan: 1 }))
      );

      // Copiar valores
      for (let r = 0; r < rows; r++) {
        const row = parsed[r] || [];
        for (let c = 0; c < cols; c++) {
          formatted[r][c].value = String(row[c] ?? '');
        }
      }

      // Aplicar merges (si los hay)
      merges.forEach((m) => {
        const { s, e } = m; // s: start {r,c}, e: end {r,c}
        const rowSpan = e.r - s.r + 1;
        const colSpan = e.c - s.c + 1;

        // Marcar la celda superior-izquierda con spans
        formatted[s.r][s.c].rowSpan = rowSpan;
        formatted[s.r][s.c].colSpan = colSpan;

        // Marcar las celdas internas como skip
        for (let r = s.r; r <= e.r; r++) {
          for (let c = s.c; c <= e.c; c++) {
            if (r === s.r && c === s.c) continue;
            // Asegurarnos que existe la celda
            if (formatted[r] && formatted[r][c]) {
              formatted[r][c].skip = true;
            }
          }
        }
      });

      setTable(formatted);
      setSelectedRow(0);
      setSelectedCol(0);
      speak('Tabla cargada correctamente');
    } catch (err) {
      console.error('Error leyendo archivo:', err);
      speak('Error al leer el archivo');
    }
  };

  /* --- Lectura de celda actual --- */
  const readCurrentCell = useCallback(() => {
    const cell = table[selectedRow]?.[selectedCol];
    if (!cell) return;
    speak(`${cell.value}`);
  }, [selectedRow, selectedCol, table]);

  /* --- Lectura de fila completa --- */
  const readFullRow = () => {
    const row = table[selectedRow];
    if (!row) {
      speak('Fila vacía');
      return;
    }
    const text = row
      .map((c, idx) => (c && !c.skip ? `Columna ${idx + 1}: ${c.value}` : null))
      .filter(Boolean)
      .join('. ');
    speak(`Fila ${selectedRow + 1}. ${text}`);
  };

  /* --- Navegación (sin romper estilos) --- */
  const moveUp = () => {
    if (selectedRow > 0) {
      setSelectedRow((p) => p - 1);
      speak('Arriba');
    } else {
      speak('Ya estás en la primera fila');
    }
  };

  const moveDown = () => {
    if (selectedRow < table.length - 1) {
      setSelectedRow((p) => p + 1);
      speak('Abajo');
    } else {
      speak('Ya estás en la última fila');
    }
  };

  const moveLeft = () => {
    if (selectedCol > 0) {
      setSelectedCol((p) => p - 1);
      speak('Izquierda');
    } else {
      speak('Ya estás en la primera columna');
    }
  };

  const moveRight = () => {
    const maxCols = table[0]?.length ?? 0;
    if (selectedCol < maxCols - 1) {
      setSelectedCol((p) => p + 1);
      speak('Derecha');
    } else {
      speak('Ya estás en la última columna');
    }
  };

  useEffect(() => {
    readCurrentCell();
  }, [selectedRow, selectedCol, readCurrentCell]);

  /* Teclado */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Si la tabla está vacía, no hacemos nada
      if (!table.length) return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          moveUp();
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveDown();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
          e.preventDefault();
          moveRight();
          break;
        case 'Enter':
          e.preventDefault();
          readFullRow();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [table, selectedRow, selectedCol]); // deps necesarios

  return (
    <div className="min-h-screen bg-background">
      <Header title="Explorador de Tablas" onBack={onBack} />

      <main className="max-w-5xl mx-auto p-6 space-y-6">

        {/* Subir archivo */}
        <section className="module-card" aria-labelledby="upload-section">
          <h2 id="upload-section" className="text-xl font-bold mb-4">Cargar Tabla</h2>

          <label className="accessible-btn bg-secondary text-secondary-foreground px-4 py-3 rounded-lg cursor-pointer flex items-center gap-2 w-fit">
            <Upload className="w-5 h-5" />
            Subir archivo CSV o Excel
            <input
              type="file"
              accept=".csv, .xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <p className="text-muted-foreground mt-2">
            La tabla cargada se leerá automáticamente con los mismos controles.
          </p>
        </section>

        {/* Controles */}
        <section className="module-card" aria-labelledby="nav-controls">
          <h2 id="nav-controls" className="text-xl font-bold mb-4">Controles de Navegación</h2>

          <div className="flex flex-col items-center gap-3">
            <button onClick={moveUp} className="accessible-btn bg-primary p-4 rounded-lg" aria-label="Mover arriba">
              <ArrowUp className="w-6 h-6" />
            </button>

            <div className="flex gap-3">
              <button onClick={moveLeft} className="accessible-btn bg-primary p-4 rounded-lg" aria-label="Mover izquierda">
                <ArrowLeft className="w-6 h-6" />
              </button>

              <button onClick={readCurrentCell} className="accessible-btn bg-accent px-6 py-4 rounded-lg" aria-label="Leer celda actual">
                <Volume2 className="w-6 h-6" />
              </button>

              <button onClick={moveRight} className="accessible-btn bg-primary p-4 rounded-lg" aria-label="Mover derecha">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>

            <button onClick={moveDown} className="accessible-btn bg-primary p-4 rounded-lg" aria-label="Mover abajo">
              <ArrowDown className="w-6 h-6" />
            </button>
          </div>

          <button
            onClick={readFullRow}
            className="accessible-btn bg-secondary px-6 py-3 rounded-lg w-full mt-4"
          >
            Leer fila completa (Enter)
          </button>
        </section>

        {/* Posición */}
        <section className="module-card" aria-live="polite" aria-atomic="true">
          <h2 className="text-lg font-bold mb-2">Posición Actual</h2>
          <p className="text-xl text-primary">
            Fila {selectedRow + 1} de {table.length}, Columna {selectedCol + 1} de {table[0]?.length ?? 0}
          </p>
          <p className="mt-2">
            <span className="font-bold">Celda:</span> {table[selectedRow]?.[selectedCol]?.value ?? ''}
          </p>
        </section>

        {/* Tabla */}
        <section className="module-card overflow-x-auto" aria-labelledby="table-section">
          <h2 id="table-section" className="text-xl font-bold mb-4">Tabla de Datos</h2>

          <table className="w-full border-collapse" role="grid">
            <tbody>
              {table.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, colIndex) => {
                    if (cell.skip) return null;
                    return (
                      <td
                        key={colIndex}
                        rowSpan={cell.rowSpan}
                        colSpan={cell.colSpan}
                        className={`p-4 border-2 w-[80px] text-center ${
                          rowIndex === selectedRow && colIndex === selectedCol ? 'bg-primary text-primary-foreground font-bold' : ''
                        }`}
                        role="gridcell"
                        tabIndex={rowIndex === selectedRow && colIndex === selectedCol ? 0 : -1}
                      >
                        {cell.value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default Table;
