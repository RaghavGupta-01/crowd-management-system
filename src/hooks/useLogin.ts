import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth';
import { useAuth } from '../context/authContext';

export function useLogin() {
  const { login } = useAuth();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ token }) => {
      login(token);
    },
  });
}
