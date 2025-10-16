import { handleAxiosError } from '@/lib/utils/error-handler';
import { apiClient } from '../axios';
import { API_CONFIG } from '../config';
import type { AxiosErrorType } from '@/lib/utils/api-error-types';
import type { RandomUserResponse, User } from '../types/user';

const GLOBAL_SEED = API_CONFIG.seed;

const PROFILE_SEED_KEY = 'randomuser_profile_seed';

export const profileService = {
  async getProfile(): Promise<User> {
    try {
      let userSeed = localStorage.getItem(PROFILE_SEED_KEY);

      const params = userSeed ? { seed: userSeed } : {};

      const response = await apiClient.get<RandomUserResponse>('', {
        params,
      });

      if (!userSeed && response.data.info?.seed) {
        localStorage.setItem(PROFILE_SEED_KEY, response.data.info.seed);
      }

      const randomUser = response.data.results[0];

      const user: User = {
        id: 1,
        name: `${randomUser.name.first} ${randomUser.name.last}`,
        email: randomUser.email,
        phone_number: randomUser.phone,
        avatar: randomUser.picture.large,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        gender: randomUser.gender,
        dob: randomUser.dob,
        registered: randomUser.registered,
        location: randomUser.location,
        cell: randomUser.cell,
        nat: randomUser.nat,
      };

      return user;
    } catch (error) {
      const errorMessage = handleAxiosError(error as AxiosErrorType);
      throw new Error(errorMessage);
    }
  },

  async getUsers(
    page: number = 1,
    results: number = 9
  ): Promise<{ users: User[]; info: RandomUserResponse['info'] }> {
    try {
      const response = await apiClient.get<RandomUserResponse>('', {
        params: {
          page,
          results,
          seed: GLOBAL_SEED,
        },
      });

      const users: User[] = response.data.results.map((randomUser, index) => ({
        id: (page - 1) * results + index + 1,
        name: `${randomUser.name.first} ${randomUser.name.last}`,
        email: randomUser.email,
        phone_number: randomUser.phone,
        avatar: randomUser.picture.large,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        gender: randomUser.gender,
        dob: randomUser.dob,
        registered: randomUser.registered,
        location: randomUser.location,
        cell: randomUser.cell,
        nat: randomUser.nat,
      }));

      return {
        users,
        info: response.data.info,
      };
    } catch (error) {
      const errorMessage = handleAxiosError(error as AxiosErrorType);
      throw new Error(errorMessage);
    }
  },

  async getUserById(userId: number): Promise<User> {
    try {
      const resultsPerPage = 9;
      const targetPage = Math.ceil(userId / resultsPerPage);

      const response = await apiClient.get<RandomUserResponse>('', {
        params: {
          seed: GLOBAL_SEED,
          results: resultsPerPage,
          page: targetPage,
        },
      });

      const userIndex = (userId - 1) % resultsPerPage;
      const randomUser = response.data.results[userIndex];

      const user: User = {
        id: userId,
        name: `${randomUser.name.first} ${randomUser.name.last}`,
        email: randomUser.email,
        phone_number: randomUser.phone,
        avatar: randomUser.picture.large,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        gender: randomUser.gender,
        dob: randomUser.dob,
        registered: randomUser.registered,
        location: randomUser.location,
        cell: randomUser.cell,
        nat: randomUser.nat,
      };

      return user;
    } catch (error) {
      const errorMessage = handleAxiosError(error as AxiosErrorType);
      throw new Error(errorMessage);
    }
  },
};
