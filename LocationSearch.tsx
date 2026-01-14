import { useState } from 'react';
import {
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface LocationSearchProps {
  onAddLocation: (name: string, lat: number, lng: number, description?: string) => void;
  currentPosition: [number, number] | null;
}

export function LocationSearch({ onAddLocation, currentPosition }: LocationSearchProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [description, setDescription] = useState('');

  const handleOpen = () => {
    if (currentPosition) {
      setLat(currentPosition[0].toFixed(6));
      setLng(currentPosition[1].toFixed(6));
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setName('');
    setLat('');
    setLng('');
    setDescription('');
  };

  const handleSubmit = () => {
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);

    if (!name.trim() || isNaN(latitude) || isNaN(longitude)) {
      return;
    }

    onAddLocation(name.trim(), latitude, longitude, description.trim() || undefined);
    handleClose();
  };

  return (
    <>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={handleOpen}
        fullWidth
      >
        Add Location
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Location</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Location Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Latitude"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              fullWidth
              required
              type="number"
              inputProps={{ step: 'any' }}
            />
            <TextField
              label="Longitude"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              fullWidth
              required
              type="number"
              inputProps={{ step: 'any' }}
            />
            <TextField
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
