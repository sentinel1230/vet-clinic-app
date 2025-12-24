import { $authHost } from './index';
import { CustomJwtPaylod } from './types';

export const getAllUsers = async (): Promise<CustomJwtPaylod[]> => {
    const { data } = await $authHost.get<CustomJwtPaylod[]>('/api/admin');
    return data;
};

export const updateUserRole = async (
    id: string,
    role: string
): Promise<{ message: string }> => {
    const { data } = await $authHost.put(`/api/admin/${id}/role`, { role });
    return data;
};

export const deleteUser = async (id: string): Promise<{ message: string }> => {
    const { data } = await $authHost.delete(`/api/admin/${id}`);
    return data;
};

export const assignUserToClinic = async (
    userId: string,
    clinicId: string
): Promise<{ message: string }> => {
    const { data } = await $authHost.post('/api/admin/assign', {
        userId,
        clinicId,
    });
    return data;
};
