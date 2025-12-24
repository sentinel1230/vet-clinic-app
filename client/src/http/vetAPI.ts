import { $authHost } from './index';
import { VetServiceType, VetResume } from './types';

export const setVetData = async (
    servicesTypeId: string,
    workExperience: number,
    resume: string
): Promise<VetServiceType> => {
    const { data } = await $authHost.post(`/api/vet/resume`, {
        servicesTypeId,
        workExperience,
        resume
    });
    return data;
};

export const getAllVetResumes = async (): Promise<VetResume[]> => {
    const { data } = await $authHost.get('/api/vet/resumes');
    return data;
};

export const getVetsByServiceType = async (servicesTypeId: string): Promise<VetResume[]> => {
    const { data } = await $authHost.get(`/api/vet/by-type/${servicesTypeId}`);
    return data;
};