import {
  Box,
  Typography,
  Grid,
  TextField,
  Card,
  Button,
  InputAdornment,
} from '@mui/material';
import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import HeightIcon from '@mui/icons-material/Height';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';

export const ConsultationView = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        sx={{ mb: 1, fontWeight: 'bold', color: '#1e293b' }}
      >
        Consulta Médica
      </Typography>
      <Typography variant="body2" sx={{ mb: 4, color: '#64748b' }}>
        Ingrese los datos clínicos del paciente para la consulta actual.
      </Typography>

      <Grid container spacing={3}>
        {/* Sección de Información del Paciente */}
        <Grid size={12}>
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <PersonIcon sx={{ color: '#6a6767', mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Información del Paciente
              </Typography>
            </Box>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Nombre(s)"
                  placeholder="Ingrese el nombre del paciente"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Apellido Paterno"
                  placeholder="Ingrese el apellido paterno del paciente"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Apellido Materno"
                  placeholder="Ingrese el apellido materno del paciente"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Edad"
                  type="number"
                />
              </Grid>
            </Grid>
          </Card>
        </Grid>
        
        {/* Sección de Signos Vitales */}
        <Grid size={12}>
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <FavoriteIcon sx={{ color: '#ef4444', mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Signos Vitales
              </Typography>
            </Box>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Presión Arterial"
                  placeholder="120/80"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">mmHg</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Temperatura"
                  type="number"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <DeviceThermostatIcon
                          sx={{ color: '#94a3b8', mr: 1 }}
                        />
                      ),
                      endAdornment: (
                        <InputAdornment position="end">°C</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Peso"
                  type="number"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <MonitorWeightIcon sx={{ color: '#94a3b8', mr: 1 }} />
                      ),
                      endAdornment: (
                        <InputAdornment position="end">kg</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  fullWidth
                  label="Talla / Estatura"
                  type="number"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <HeightIcon sx={{ color: '#94a3b8', mr: 1 }} />
                      ),
                      endAdornment: (
                        <InputAdornment position="end">cm</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
            </Grid>
          </Card>
        </Grid>

        {/* Sección de Diagnóstico y Notas */}
        <Grid size={12}>
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: '600' }}>
              Diagnóstico y Observaciones
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Escriba aquí el motivo de la consulta y el diagnóstico preventivo..."
            />

            <Box
              sx={{
                mt: 3,
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 2,
              }}
            >
              <Button variant="outlined" color="inherit">
                Cancelar
              </Button>
              <Button variant="contained" sx={{ px: 4, bgcolor: '#2563eb' }}>
                Finalizar Consulta
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
