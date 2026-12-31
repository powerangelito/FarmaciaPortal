import { useEffect, useMemo, useState } from 'react';

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import RefreshIcon from '@mui/icons-material/Refresh';
import KeyIcon from '@mui/icons-material/Key';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';

import { useUsers } from '../hooks/useUsers';
import { UserFormDialog } from '../components/users/UserFormDialog';
import { ResetPasswordDialog } from '../components/users/ResetPasswordDialog';

import type { User } from '../../core/entities/User';
import type { RegisterDto } from '../../core/interfaces/UserInterfaces';
import { getApiError } from '../../data/sources/api.errors';

export const UserAdminView = () => {
  const {
    users,
    roles,
    loading,
    saving,
    error,
    cargarDatos,
    registrar,
    actualizar,
    cambiarEstatus,
    restablecerPassword,
  } = useUsers();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [formOpen, setFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [passwordUser, setPasswordUser] = useState<User | null>(null);
  const [statusUser, setStatusUser] = useState<User | null>(null);

  const [notification, setNotification] = useState<{
    message: string;
    severity: 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    void cargarDatos();
  }, [cargarDatos]);

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch = [user.username, user.nombreCompleto, user.email, user.rol].some((value) =>
        value.toLowerCase().includes(term),
      );

      const matchesRole = roleFilter === 0 || user.rolid === roleFilter;

      const matchesStatus = statusFilter === 'all' || user.activo === (statusFilter === 'active');

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeUsers = users.filter((user) => user.activo).length;

  const currentPage = Math.min(page, Math.max(0, Math.ceil(filteredUsers.length / rowsPerPage) - 1));

  const visibleUsers = filteredUsers.slice(currentPage * rowsPerPage, currentPage * rowsPerPage + rowsPerPage);

  const notify = (message: string, severity: 'success' | 'error' = 'success') => {
    setNotification({ message, severity });
  };

  const openCreate = () => {
    setSelectedUser(null);
    setFormOpen(true);
  };

  const openEdit = (user: User) => {
    setSelectedUser(user);
    setFormOpen(true);
  };

  const handleSave = async (dto: RegisterDto) => {
    let message: string;

    if (selectedUser) {
      const { password: _password, ...updateDto } = dto;
      void _password;

      message = await actualizar(selectedUser.usuarioid, updateDto);
    } else {
      message = await registrar(dto);
    }

    setFormOpen(false);
    notify(message);
  };

  const handleStatus = async () => {
    if (!statusUser) return;

    try {
      const message = await cambiarEstatus(statusUser.usuarioid, !statusUser.activo);

      setStatusUser(null);
      notify(message);
    } catch (err: unknown) {
      notify(getApiError(err), 'error');
    }
  };

  const handlePassword = async (password: string) => {
    if (!passwordUser) return;

    const message = await restablecerPassword(passwordUser.usuarioid, password);

    setPasswordUser(null);
    notify(message);
  };

  const summary = [
    {
      label: 'Total usuarios',
      value: users.length,
      color: 'primary.main',
    },
    {
      label: 'Usuarios activos',
      value: activeUsers,
      color: 'success.main',
    },
    {
      label: 'Usuarios inactivos',
      value: users.length - activeUsers,
      color: 'error.main',
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
        Administración de Usuarios
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(3, 1fr)',
          },
          gap: 2,
          mb: 3,
        }}
      >
        {summary.map((item) => (
          <Paper key={item.label} variant="outlined" sx={{ p: 2.5 }}>
            <Typography color="text.secondary">{item.label}</Typography>

            <Typography variant="h4" sx={{ fontWeight: 'bold', color: item.color }}>
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <TextField
            label="Buscar usuario"
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            sx={{ flex: 1, minWidth: 180 }}
          />

          <TextField
            select
            label="Rol"
            size="small"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(Number(e.target.value));
              setPage(0);
            }}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value={0}>Todos los roles</MenuItem>

            {roles.map((role) => (
              <MenuItem key={role.rolid} value={role.rolid}>
                {role.nombreRol}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Estatus"
            size="small"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(0);
            }}
            sx={{ minWidth: 140 }}
          >
            <MenuItem value="all">Todos</MenuItem>
            <MenuItem value="active">Activos</MenuItem>
            <MenuItem value="inactive">Inactivos</MenuItem>
          </TextField>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
            disabled={loading || saving || roles.length === 0}
          >
            Nuevo usuario
          </Button>

          <Tooltip title="Actualizar listado">
            <span>
              <IconButton
                onClick={() => void cargarDatos()}
                disabled={loading || saving}
                aria-label="Actualizar listado"
              >
                <RefreshIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Paper>

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Usuario</TableCell>
              <TableCell>Nombre completo</TableCell>
              <TableCell>Correo electrónico</TableCell>
              <TableCell>Rol</TableCell>
              <TableCell>Estatus</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <CircularProgress size={28} sx={{ my: 3 }} />
                </TableCell>
              </TableRow>
            ) : visibleUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No se encontraron usuarios.
                </TableCell>
              </TableRow>
            ) : (
              visibleUsers.map((user) => (
                <TableRow key={user.usuarioid} hover>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.nombreCompleto}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.rol}</TableCell>

                  <TableCell>
                    <Chip
                      label={user.activo ? 'Activo' : 'Inactivo'}
                      color={user.activo ? 'success' : 'error'}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      <Tooltip title="Editar usuario">
                        <IconButton
                          color="primary"
                          onClick={() => openEdit(user)}
                          aria-label="Editar usuario"
                          disabled={saving}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Restablecer contraseña">
                        <IconButton
                          onClick={() => setPasswordUser(user)}
                          aria-label="Restablecer contraseña"
                          disabled={saving}
                        >
                          <KeyIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title={user.activo ? 'Desactivar usuario' : 'Activar usuario'}>
                        <IconButton
                          color={user.activo ? 'error' : 'success'}
                          onClick={() => setStatusUser(user)}
                          aria-label={user.activo ? 'Desactivar usuario' : 'Activar usuario'}
                          disabled={saving}
                        >
                          <PowerSettingsNewIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={filteredUsers.length}
          page={currentPage}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage="Registros por página:"
          onPageChange={(_, value) => setPage(value)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
        />
      </TableContainer>

      {formOpen && (
        <UserFormDialog
          user={selectedUser}
          roles={roles}
          saving={saving}
          onClose={() => setFormOpen(false)}
          onSave={handleSave}
        />
      )}

      {passwordUser && (
        <ResetPasswordDialog
          user={passwordUser}
          saving={saving}
          onClose={() => setPasswordUser(null)}
          onSave={handlePassword}
        />
      )}

      <Dialog
        open={statusUser !== null}
        onClose={saving ? undefined : () => setStatusUser(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>{statusUser?.activo ? 'Desactivar usuario' : 'Activar usuario'}</DialogTitle>

        <DialogContent>
          ¿Confirmas que deseas {statusUser?.activo ? 'desactivar' : 'activar'} al usuario{' '}
          <strong>{statusUser?.username}</strong>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setStatusUser(null)} disabled={saving}>
            Cancelar
          </Button>

          <Button
            variant="contained"
            color={statusUser?.activo ? 'error' : 'success'}
            onClick={() => void handleStatus()}
            disabled={saving}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={notification !== null}
        autoHideDuration={5000}
        onClose={() => setNotification(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <Alert severity={notification?.severity ?? 'success'} onClose={() => setNotification(null)} variant="filled">
          {notification?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
