'use client';

import { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, FormControlLabel, Checkbox, TextField, Box
} from '@mui/material';
import { Settings } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleColumnVisibility, addColumn } from '@/store/tableSlice';
import { ColumnConfig } from '@/types';

export default function ManageColumnsModal() {
  const dispatch = useAppDispatch();
  const columns = useAppSelector(state => state.table.columns);
  const [open, setOpen] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      const newColumn: ColumnConfig = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '_'),
        label: newColumnName,
        visible: true,
        sortable: true
      };
      dispatch(addColumn(newColumn));
      setNewColumnName('');
    }
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<Settings />}
        onClick={() => setOpen(true)}
        sx={{ mb: 2 }}
      >
        Manage Columns
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Manage Columns</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              label="Add New Column"
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddColumn()}
              sx={{ mb: 1 }}
            />
            <Button variant="contained" onClick={handleAddColumn}>
              Add Column
            </Button>
          </Box>

          <Box>
            {columns.map(column => (
              <FormControlLabel
                key={column.id}
                control={
                  <Checkbox
                    checked={column.visible}
                    onChange={() => dispatch(toggleColumnVisibility(column.id))}
                  />
                }
                label={column.label}
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
