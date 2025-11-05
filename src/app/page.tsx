import { Box, Container, Typography, AppBar, Toolbar } from '@mui/material';
import DataTable from '@/components/DataTable';
import ImportExportButtons from '@/components/ImportExportButtons';
import ManageColumnsModal from '@/components/ManageColumnsModal';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Dynamic Data Table Manager
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <ManageColumnsModal />
          <ImportExportButtons />
        </Box>
        
        <DataTable />
      </Container>
    </Box>
  );
}
