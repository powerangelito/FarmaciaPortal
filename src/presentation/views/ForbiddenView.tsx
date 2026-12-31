import { Box, Button, Paper, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../core/config/routes';

export const ForbiddenView = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          p: 5,
          width: '100%',
          maxWidth: 520,
          textAlign: 'center',
          borderRadius: 3,
        }}
      >
        <LockOutlinedIcon
          sx={{
            fontSize: 72,
            color: 'error.main',
            mb: 2,
          }}
        />

        <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
          403
        </Typography>

        <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }}>
          Acceso denegado
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 2, mb: 4 }}>
          No tienes los permisos necesarios para acceder a este módulo. Si necesitas acceso, comunícate con el
          administrador del sistema.
        </Typography>

        <Button
          variant="contained"
          startIcon={<HomeOutlinedIcon />}
          onClick={() => navigate(ROUTES.DASHBOARD, { replace: true })}
        >
          Regresar al inicio
        </Button>
      </Paper>
    </Box>
  );
};
