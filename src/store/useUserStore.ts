import { create } from 'zustand';
import type { UserStore } from '../types';

export const useUserStore = create<UserStore>((set) => ({
  userData: {
    fullName: '',
    career: '',
    email: '',
    phone: '',
    bio: '',
    university: 'UABC'
  },
  setUserData: (newData) => 
    set((state) => ({
      userData: { ...state.userData, ...newData }
    })),
}));