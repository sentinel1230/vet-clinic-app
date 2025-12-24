import { jwtDecode } from 'jwt-decode';
import { $host, $authHost } from './index';
import { CustomJwtPaylod } from './types';

export const registration = async (email: string, password: string): Promise<CustomJwtPaylod> => {
    const { data } = await $host.post('api/user/registration', { email, password });

    localStorage.setItem('accessToken', data.accessToken);
    return data;
}

export const login = async (email: string, password: string): Promise<CustomJwtPaylod> => {
    const { data } = await $host.post('api/user/login', { email, password })

    localStorage.setItem('accessToken', data.accessToken);
    return jwtDecode(data.accessToken);
}

export const logout = async (): Promise<void> => {
    localStorage.removeItem('accessToken')
    await $host.post('api/user/logout');
}

export const check = async () => {
    const { data } = await $host.get('api/user/refresh');
    localStorage.setItem('accessToken', data.accessToken);
    return data;
}

export const updateProfileImage = async (formData: FormData): Promise<CustomJwtPaylod> => {
    const { data } = await $authHost.post(`/api/user/profile/image`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return data;
}