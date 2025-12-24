import { JwtPayload } from "jwt-decode";

export interface CustomJwtPaylod extends JwtPayload {
    email: string;
    id: string;
    isActivated: boolean;
    role: string;
    profileImage: string;
}

export interface Pet {
    id: string;
    userId: string;
    name: string;
    type: string;
    breed: string;
    age: number;
    weight: number;
    commonInfo?: string;
    image?: string;
}

export interface ServiceType {
    id: string;
    servicesTypeName: string;
    servicesTypeDescription?: string;
    servicesTypeImage?: string;
}

export interface Service {
    id: string;
    servicesTypeId: string;
    serviceName: string;
    serviceCost: string;
    serviceDuration: string;
}

export interface VetServiceType {
    id: string;
    vetId: string;
    servicesTypeId: string;
    workExperience: number;
    resume: string;
}

export interface VetResume {
    vetId: string;
    email: string;
    profileImage?: string;
    servicesTypeId: string;
    servicesTypeName: string;
    servicesTypeDescription: string;
    workExperience: number;
    resume: string;
}

export interface ScheduleEntry {
    id?: string;
    vetId: string;
    weekday: number;
    startTime: string;
    endTime: string;
    isDayOff: boolean;
}

export interface Clinic {
    id: string;
    name?: string;
    location: string;
    info?: string;
    phone?: string;
    workingHours: string;
    image?: string;
}

export interface Appointment {
    id: string;
    clientId: string; // = userId
    petId: string;
    serviceTypeId: string;
    serviceId: string;
    vetId: string;
    appointmentDate: string; // ISO string
    description?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateAppointmentDto {
    petId: string;
    serviceTypeId: string;
    serviceId: string;
    vetId: string;
    appointmentDate: string; // "2025-06-21"
    appointmentTime: string; // "10:30"
    description?: string;
}

export type AvailableSlot = string & { __brand: "AvailableSlot" };

export interface VetAppointment extends Appointment {
    pet: {
        id: string;
        name: string;
        breed: string;
    };
    client: {
        id: string;
        email: string;
    };
    service: {
        id: string;
        serviceName: string;
    };
}