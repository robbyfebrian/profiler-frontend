import { profileService } from '@/lib/api/services/profile';
import { useQuery } from '@tanstack/react-query';

export const profileKeys = {
  all: ['profile'] as const,
  details: () => [...profileKeys.all, 'detail'] as const,
  detail: () => [...profileKeys.details()] as const,
  users: (page: number, results: number) =>
    [...profileKeys.all, 'users', page, results] as const,
  userById: (id: number) => [...profileKeys.all, 'user', id] as const,
};

export const useProfile = () => {
  return useQuery({
    queryKey: profileKeys.detail(),
    queryFn: profileService.getProfile,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUsers = (page: number = 1, results: number = 9) => {
  return useQuery({
    queryKey: profileKeys.users(page, results),
    queryFn: () => profileService.getUsers(page, results),
    staleTime: 5 * 60 * 1000,
  });
};

export const useUserById = (userId: number) => {
  return useQuery({
    queryKey: profileKeys.userById(userId),
    queryFn: () => profileService.getUserById(userId),
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
};
