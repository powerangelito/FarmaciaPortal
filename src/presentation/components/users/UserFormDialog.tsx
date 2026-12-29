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
  MenuItem,
  TextField,
} from '@mui/material';

import type { User } from '../../../core/entities/User';
import { ROLES, type Role } from '../../../core/entities/Role';
import type { RegisterDto } from '../../../core/interfaces/UserInterfaces';
import { getApiError } from '../../../data/sources/api.errors';

interface Props {
  user: User | null;
  roles: Role[];
  saving: boolean;
  onClose: () => void;
  onSave: (dto: RegisterDto) => Promise<void>;
}

export const UserFormDialog = ({ user, roles, saving, onClose, onSave }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<RegisterDto>({
    username: user?.username ?? '',
    nombres: user?.nombres ?? '',
    apellidoPaterno: user?.apellidoPaterno ?? '',
    apellidoMaterno: user?.apellidoMaterno ?? '',
    email: user?.email ?? '',
    rolid: user?.rolid ?? 0,
    cedulaProfesional: user?.cedulaProfesional ?? '',
    password: '',
  });

  const selectedRole = roles.find((role) => role.rolid === form.rolid);
  const isDoctor = selectedRole?.nombreRol === ROLES.DOCTOR;

  const updateField = <K extends keyof RegisterDto>(field: K, value: RegisterDto[K]) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!selectedRole) {
      setError('Selecciona un rol.');
      return;
    }

    if (isDoctor && !form.cedulaProfesional?.trim()) {
      setError('La cédula profesional es obligatoria.');
      return;
    }

    try {
      await onSave({
        ...form,
        username: form.username.trim(),
        nombres: form.nombres.trim(),
        apellidoPaterno: form.apellidoPaterno.trim(),
        apellidoMaterno: form.apellidoMaterno?.trim() || null,
        email: form.email.trim(),
        cedulaProfesional: isDoctor ? form.cedulaProfesional?.trim() || null : null,
      });
    } catch (err: unknown) {
      setError(getApiError(err));
    }
  };

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{user ? 'Editar usuario' : 'Registrar usuario'}</DialogTitle>

        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
              },
              gap: 2,
              pt: 1,
            }}
          >
            <TextField
              label="Usuario"
              value={form.username}
              onChange={(e) => updateField('username', e.target.value)}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 50 } }}
            />

            <TextField
              select
              label="Rol"
              value={form.rolid}
              onChange={(e) => updateField('rolid', Number(e.target.value))}
              fullWidth
            >
              <MenuItem value={0} disabled>
                Seleccionar rol
              </MenuItem>

              {roles.map((role) => (
                <MenuItem key={role.rolid} value={role.rolid}>
                  {role.nombreRol}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Nombres"
              value={form.nombres}
              onChange={(e) => updateField('nombres', e.target.value)}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />

            <TextField
              label="Apellido paterno"
              value={form.apellidoPaterno}
              onChange={(e) => updateField('apellidoPaterno', e.target.value)}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />

            <TextField
              label="Apellido materno"
              value={form.apellidoMaterno ?? ''}
              onChange={(e) => updateField('apellidoMaterno', e.target.value)}
              fullWidth
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />

            <TextField
              label="Correo electrónico"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />

            {isDoctor && (
              <TextField
                label="Cédula profesional"
                value={form.cedulaProfesional ?? ''}
                onChange={(e) => updateField('cedulaProfesional', e.target.value)}
                required
                fullWidth
                sx={{ gridColumn: '1 / -1' }}
                slotProps={{ htmlInput: { maxLength: 30 } }}
              />
            )}

            {!user && (
              <TextField
                label="Contraseña"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                required
                fullWidth
                sx={{ gridColumn: '1 / -1' }}
                helperText="Mínimo 8 caracteres."
                slotProps={{ htmlInput: { minLength: 8 } }}
              />
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={saving}>
            Cancelar
          </Button>

          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar usuario'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
