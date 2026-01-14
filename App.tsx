import { useState } from 'react';
import {
  Box,
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Paper,
  Typography,
  Snackbar,
  Alert,
  ButtonGroup,
  Button,
} from '@mui/material';
import { MapComponent, Location } from './components/MapComponent';
import { LocationList } from './components/LocationList';
import { LocationSearch } from './components/LocationSearch';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// Initial sample locations
const initialLocations: Location[] = [
  {
    id: '1',
    name: 'Eiffel Tower',
    lat: 48.8584,
    lng: 2.2945,
    description: 'Iconic iron lattice tower in Paris',
  },
  {
    id: '2',
    name: 'Statue of Liberty',
    lat: 40.6892,
    lng: -74.0445,
    description: 'Colossal neoclassical sculpture in New York Harbor',
  },
];

export default function App() {
  const [locations, setLocations] = useState<Location[]>(initialLocations);
  const [mapCenter, setMapCenter] = useState<[number, number]>([48.8584, 2.2945]);
  const [mapZoom, setMapZoom] = useState(3);
  const [clickPosition, setClickPosition] = useState<[number, number] | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });
  const [activeView, setActiveView] = useState<'clients' | 'assets'>('clients');

  const handleAddLocation = (name: string, lat: number, lng: number, description?: string) => {
    const newLocation: Location = {
      id: Date.now().toString(),
      name,
      lat,
      lng,
      description,
    };
    setLocations([...locations, newLocation]);
    setMapCenter([lat, lng]);
    setMapZoom(13);
    setSnackbar({
      open: true,
      message: `Location "${name}" added successfully!`,
      severity: 'success',
    });
  };

  const handleDeleteLocation = (id: string) => {
    const location = locations.find((loc) => loc.id === id);
    setLocations(locations.filter((loc) => loc.id !== id));
    setSnackbar({
      open: true,
      message: `Location "${location?.name}" deleted`,
      severity: 'success',
    });
  };

  const handleLocateLocation = (lat: number, lng: number) => {
    setMapCenter([lat, lng]);
    setMapZoom(13);
  };

  const handleMapClick = (lat: number, lng: number) => {
    setClickPosition([lat, lng]);
    setSnackbar({
      open: true,
      message: 'Click "Add Location" to save this position',
      severity: 'success',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
          {/* Sidebar */}
          <Box
            sx={{
              width: 400,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              borderRight: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            {/* Header */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderBottom: 1,
                borderColor: 'divider',
                borderRadius: 0,
              }}
            >
              <Typography variant="h4" component="h1" gutterBottom>
                Location Finder
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Click on the map to select a location, or use the button below to add a custom location.
              </Typography>
            </Paper>

            {/* Add Location Button */}
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
              <LocationSearch
                onAddLocation={handleAddLocation}
                currentPosition={clickPosition}
              />
            </Box>

            {/* Locations List */}
            <Box sx={{ flex: 1, overflow: 'hidden' }}>
              <LocationList
                locations={locations}
                onDeleteLocation={handleDeleteLocation}
                onLocateLocation={handleLocateLocation}
              />
            </Box>
          </Box>

          {/* Map */}
          <Box sx={{ flex: 1, position: 'relative' }}>
            {/* View Toggle Buttons */}
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1000,
              }}
            >
              <ButtonGroup
                variant="contained"
                sx={{
                  bgcolor: 'white',
                  boxShadow: 3,
                  '& .MuiButton-root': {
                    bgcolor: 'white',
                    color: 'text.primary',
                    border: '1px solid',
                    borderColor: 'divider',
                    px: 4,
                    py: 1,
                    '&:hover': {
                      bgcolor: 'grey.100',
                    },
                  },
                  '& .MuiButton-root.active': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                  },
                }}
              >
                <Button
                  className={activeView === 'clients' ? 'active' : ''}
                  onClick={() => setActiveView('clients')}
                >
                  Clients Overview
                </Button>
                <Button
                  className={activeView === 'assets' ? 'active' : ''}
                  onClick={() => setActiveView('assets')}
                >
                  SCB Assets View
                </Button>
              </ButtonGroup>
            </Box>

            <MapComponent
              locations={locations}
              center={mapCenter}
              zoom={mapZoom}
              onMapClick={handleMapClick}
            />
          </Box>

          {/* Snackbar for notifications */}
          <Snackbar
            open={snackbar.open}
            autoHideDuration={3000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Box>
      </ThemeProvider>
    </div>
  );
}