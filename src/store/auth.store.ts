import { create } from 'zustand';
import Cookies from 'js-cookie';
import { UserType } from '../types/types';

interface AuthState {
    user: UserType | null;
    token: string | null;
    setTokenData: (user: UserType, token: string) => void;
    removeTokenData: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: Cookies.get('token') || null,

    setTokenData: (user, token) => {
        Cookies.set('token', token, { expires: 7 });
        localStorage.setItem('user', JSON.stringify(user));
        set({ user, token });
    },

    removeTokenData: () => {
        Cookies.remove('token');
        localStorage.removeItem('user');
        set({ user: null, token: null });
    },
}));

export default useAuthStore;