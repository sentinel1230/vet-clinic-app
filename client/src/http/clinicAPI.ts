import { $host, $authHost } from './index';
import { Clinic } from './types';

export const getAllClinics = async (): Promise<Clinic[]> => {
    const { data } = await $host.get<Clinic[]>('/api/clinic');
    return data;
};

export const createClinic = async (
    clinicData: Partial<Clinic>
): Promise<Clinic> => {
    const { data } = await $authHost.post(`/api/clinic`, clinicData);
    return data;
}

export const updateClinic = async (
    id: string,
    clinicData: Partial<Omit<Clinic, 'id'>>
): Promise<Clinic> => {
    const { data } = await $authHost.put(`/api/clinic/${id}`, clinicData);
    return data;
}

export const deleteClinic = async (id: string): Promise<{ message: string }> => {
    const { data } = await $authHost.delete(`/api/clinic/${id}`);
    return data;
};