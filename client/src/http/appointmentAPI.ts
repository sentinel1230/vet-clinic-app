import { $authHost } from "./index";
import {
    Appointment,
    CreateAppointmentDto,
    AvailableSlot,
    VetAppointment
} from "./types";

export const createAppointment = async (data: CreateAppointmentDto): Promise<Appointment> => {
    const response = await $authHost.post<Appointment>("api/appointment", data);
    return response.data;
};

export const getAvailableSlots = async (
    vetId: string,
    date: string
): Promise<AvailableSlot[]> => {
    const response = await $authHost.get<AvailableSlot[]>(`api/appointment/slots/${vetId}?date=${date}`);
    return response.data;
};

export const getUserAppointments = async (): Promise<Appointment[]> => {
    const response = await $authHost.get<Appointment[]>('api/appointment/user');
    return response.data;
};

export const deleteUserAppointment = async (id: string): Promise<{ message: string }> => {
    const response = await $authHost.delete<{ message: string }>(`api/appointment/${id}`);
    return response.data;
};

export const getVetAppointments = async (): Promise<VetAppointment[]> => {
    const response = await $authHost.get<VetAppointment[]>('api/appointment/vet');
    return response.data;
};

export const getAllAppointments = async (): Promise<VetAppointment[]> => {
    const { data } = await $authHost.get('/api/appointment');
    return data;
};
