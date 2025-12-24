import { $authHost } from './index';
import { Pet } from './types';

export const getAllPets = async (): Promise<Pet[]> => {
    const { data } = await $authHost.get('/api/pet');
    return data;
};

export const createPet = async (pet: Omit<Partial<Pet>, 'id' | 'userId'>): Promise<Pet> => {
    const { data } = await $authHost.post('/api/pet', pet);
    return data;
};

export const updatePet = async (id: string, pet: Omit<Partial<Pet>, 'id' | 'userId'>): Promise<Pet> => {
    const { data } = await $authHost.put(`/api/pet/${id}`, pet);
    return data;
};

export const deletePet = async (id: string): Promise<{ message: string }> => {
    const { data } = await $authHost.delete(`/api/pet/${id}`);
    return data;
};
