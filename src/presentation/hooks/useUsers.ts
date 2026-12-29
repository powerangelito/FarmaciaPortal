import { useCallback, useState } from 'react';
import { userRepository } from '../../data/repositories/UserRepository';
import { getApiError } from '../../data/sources/api.errors';

import type { User } from '../../core/entities/User';
import type { Role } from '../../core/entities/Role';

import type { RegisterDto, UpdateUsuarioDto, ApiResponse } from '../../core/interfaces/UserInterfaces';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [usuarios, catalogoRoles] = await Promise.all([
        userRepository.obtenerUsuarios(),
        userRepository.obtenerRoles(),
      ]);

      setUsers(usuarios);
      setRoles(catalogoRoles);
    } catch (err: unknown) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const ejecutarOperacion = async (
    operacion: () => Promise<ApiResponse>,
    actualizarListado = true,
  ): Promise<string> => {
    setSaving(true);

    try {
      const response = await operacion();

      if (actualizarListado) {
        await cargarDatos();
      }

      return response.message;
    } finally {
      setSaving(false);
    }
  };

  const registrar = (dto: RegisterDto) => ejecutarOperacion(() => userRepository.registrar(dto));

  const actualizar = (id: number, dto: UpdateUsuarioDto) => ejecutarOperacion(() => userRepository.actualizar(id, dto));

  const cambiarEstatus = (id: number, activo: boolean) =>
    ejecutarOperacion(() => userRepository.cambiarEstatus(id, { activo }));

  const restablecerPassword = (id: number, password: string) =>
    ejecutarOperacion(() => userRepository.restablecerPassword(id, { password }), false);

  return {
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
  };
};
