import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from '@mui/material';

import type { User } from '../../../core/entities/User';
import { getApiError } from '../../../data/sources/api.errors';

interface Props {
  user: User;
  saving: boolean;
  onClose: () => void;
  onSave: (password: string) => Promise<void>;
}

export const ResetPasswordDialog = ({ user, saving, onClose, onSave }: Props) => {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (password !== confirmation) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      await onSave(password);
    } catch (err: unknown) {
      setError(getApiError(err));
    }
  };

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="xs">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>Restablecer contraseña</DialogTitle>

        <DialogContent dividers>
          <Typography sx={{ mb: 2 }}>
            Usuario: <strong>{user.username}</strong>
          </Typography>

          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Nueva contraseña"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            fullWidth
            required
          />

          <TextField
            label="Confirmar contraseña"
            type="password"
            autoComplete="new-password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            margin="normal"
            fullWidth
            required
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={saving}>
            Cancelar
          </Button>

          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Guardando...' : 'Restablecer'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
