import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Paper,
  Box,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  LocationOn as LocationOnIcon,
} from '@mui/icons-material';
import type { Location } from './MapComponent';

interface LocationListProps {
  locations: Location[];
  onDeleteLocation: (id: string) => void;
  onLocateLocation: (lat: number, lng: number) => void;
}

export function LocationList({ locations, onDeleteLocation, onLocateLocation }: LocationListProps) {
  return (
    <Paper elevation={0} sx={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" component="h2">
          Saved Locations ({locations.length})
        </Typography>
      </Box>
      <List sx={{ flex: 1, overflow: 'auto' }}>
        {locations.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              No locations saved yet. Click on the map or use "Add Location" to add your first location.
            </Typography>
          </Box>
        ) : (
          locations.map((location) => (
            <ListItem
              key={location.id}
              secondaryAction={
                <Box>
                  <IconButton
                    edge="end"
                    aria-label="locate"
                    onClick={() => onLocateLocation(location.lat, location.lng)}
                    sx={{ mr: 1 }}
                  >
                    <LocationOnIcon />
                  </IconButton>
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => onDeleteLocation(location.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              }
              sx={{
                borderBottom: 1,
                borderColor: 'divider',
                '&:last-child': { borderBottom: 0 },
              }}
            >
              <ListItemText
                primary={location.name}
                secondary={
                  <>
                    <Typography component="span" variant="body2" color="text.primary">
                      {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                    </Typography>
                    {location.description && (
                      <>
                        <br />
                        {location.description}
                      </>
                    )}
                  </>
                }
              />
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
}
