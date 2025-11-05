'use client';

import { Button, Box, Alert, Snackbar } from '@mui/material';
import { Upload, Download } from '@mui/icons-material';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setRows } from '@/store/tableSlice';
import { useState } from 'react';
import { TableRow } from '@/types';

export default function ImportExportButtons() {
  const dispatch = useAppDispatch();
  const { rows, columns } = useAppSelector(state => state.table);
  const [error, setError] = useState<string | null>(null);

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        try {
          const importedRows: TableRow[] = results.data
            .filter((row: any) => row.name && row.email)
            .map((row: any, index: number) => ({
              id: `imported-${Date.now()}-${index}`,
              name: row.name || '',
              email: row.email || '',
              age: parseInt(row.age) || 0,
              role: row.role || '',
              ...row
            }));

          dispatch(setRows(importedRows));
        } catch (err) {
          setError('Invalid CSV format. Please check your file.');
        }
      },
      error: () => {
        setError('Failed to parse CSV file.');
      }
    });

    event.target.value = '';
  };

  const handleExport = () => {
    const visibleColumns = columns.filter(col => col.visible);
    const exportData = rows.map(row => {
      const exportRow: any = {};
      visibleColumns.forEach(col => {
        exportRow[col.label] = row[col.id];
      });
      return exportRow;
    });

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `table-data-${Date.now()}.csv`);
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
      <Button
        variant="contained"
        component="label"
        startIcon={<Upload />}
      >
        Import CSV
        <input
          type="file"
          hidden
          accept=".csv"
          onChange={handleImport}
        />
      </Button>

      <Button
        variant="contained"
        onClick={handleExport}
        startIcon={<Download />}
      >
        Export CSV
      </Button>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError(null)}
      >
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
