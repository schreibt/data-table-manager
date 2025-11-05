'use client';

import { useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, TablePagination, IconButton, TextField,
  TableSortLabel, Box, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, Tooltip
} from '@mui/material';
import { Edit, Delete, Save, Cancel } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSearchTerm, setSort, setPage, updateRow, deleteRow } from '@/store/tableSlice';
import { TableRow as TableRowType } from '@/types';

export default function DataTable() {
  const dispatch = useAppDispatch();
  const { rows, columns, searchTerm, sortColumn, sortDirection, page, rowsPerPage } = 
    useAppSelector(state => state.table);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<Partial<TableRowType>>({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);

  const visibleColumns = columns.filter(col => col.visible);

  // Search filtering
  const filteredRows = rows.filter(row =>
    Object.values(row).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Sorting
  const sortedRows = [...filteredRows].sort((a, b) => {
    if (!sortColumn) return 0;
    
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];
    
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const paginatedRows = sortedRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleEdit = (row: TableRowType) => {
    setEditingId(row.id);
    setEditedData(row);
  };

  const handleSave = () => {
    if (editingId && editedData) {
      dispatch(updateRow({ ...editedData, id: editingId } as TableRowType));
      setEditingId(null);
      setEditedData({});
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditedData({});
  };

  const handleDeleteClick = (id: string) => {
    setRowToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setDeleteDialogOpen(false);
      setRowToDelete(null);
    }
  };

  return (
    <Box>
      <TextField
        fullWidth
        label="Search"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        sx={{ mb: 2 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map(column => (
                <TableCell key={column.id}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortColumn === column.id}
                      direction={sortColumn === column.id ? sortDirection : 'asc'}
                      onClick={() => dispatch(setSort(column.id))}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map(row => (
              <TableRow key={row.id}>
                {visibleColumns.map(column => (
                  <TableCell key={column.id}>
                    {editingId === row.id ? (
                      <TextField
                        value={editedData[column.id] || ''}
                        onChange={(e) => setEditedData({
                          ...editedData,
                          [column.id]: column.id === 'age' ? 
                            Number(e.target.value) : e.target.value
                        })}
                        size="small"
                        type={column.id === 'age' ? 'number' : 'text'}
                      />
                    ) : (
                      row[column.id]
                    )}
                  </TableCell>
                ))}
                <TableCell>
                  {editingId === row.id ? (
                    <>
                      <Tooltip title="Save">
                        <IconButton onClick={handleSave} color="primary">
                          <Save />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Cancel">
                        <IconButton onClick={handleCancel}>
                          <Cancel />
                        </IconButton>
                      </Tooltip>
                    </>
                  ) : (
                    <>
                      <Tooltip title="Edit">
                        <IconButton onClick={() => handleEdit(row)} color="primary">
                          <Edit />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton onClick={() => handleDeleteClick(row.id)} color="error">
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sortedRows.length}
        page={page}
        onPageChange={(_, newPage) => dispatch(setPage(newPage))}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10]}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this row?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
