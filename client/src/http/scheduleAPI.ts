import { $authHost } from './index';
import { ScheduleEntry } from './types';

export const getVetSchedule = async (vetId: string): Promise<ScheduleEntry[]> => {
    const { data } = await $authHost.get(`/api/schedule/${vetId}`);
    return data;
};

export const updateFullSchedule = async (
    vetId: string,
    schedule: Partial<ScheduleEntry>[]
): Promise<ScheduleEntry[]> => {
    const { data } = await $authHost.put(`/api/schedule/${vetId}`, schedule);
    return data;
};

export const createScheduleDay = async (
    entry: ScheduleEntry
): Promise<ScheduleEntry> => {
    const { data } = await $authHost.post('/api/schedule', entry);
    return data;
};

export const deleteScheduleDay = async (scheduleId: string): Promise<{ message: string }> => {
    const { data } = await $authHost.delete(`/api/schedule/${scheduleId}`);
    return data;
};

export const getMySchedule = async (): Promise<ScheduleEntry[]> => {
    const { data } = await $authHost.get('/api/schedule/me');
    return data;
};