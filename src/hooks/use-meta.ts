import { useEffect } from 'react';

export interface MetaData {
  title: string;
  description: string;
}

export const useMeta = (meta: MetaData) => {
  useEffect(() => {
    if (meta.title) {
      document.title = meta.title;
    }

    if (meta.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', meta.description);
    }
  }, [meta]);
};

export const META_DATA: Record<string, MetaData> = {
  users: {
    title: 'Users List - Profiler',
    description: 'Kelola dan lihat daftar pengguna',
  },
  userDetail: {
    title: 'User Detail - Profiler',
    description: 'Lihat detail informasi pengguna',
  },
  profile: {
    title: 'My Profile - Profiler',
    description: 'Kelola informasi profil Anda',
  },
};
