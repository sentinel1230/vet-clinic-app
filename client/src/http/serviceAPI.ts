import { $host } from './index';
import { ServiceType, Service } from './types';

export const getAllServicesTypes = async (): Promise<ServiceType[]> => {
    const { data } = await $host.get<ServiceType[]>('/api/services/types');
    return data;
};

export const getServicesByTypeId = async (typeId: string): Promise<{ serviceType: ServiceType; services: Service[] }> => {
    const { data } = await $host.get(`/api/services/type/${typeId}`);
    return data;
};
