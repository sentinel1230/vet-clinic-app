import {
    USER_APPOINTMENTS_ROUTE,
    USER_PETS_ROUTE,
    VET_SCHEDULE_ROUTE,
    VET_PROFILE_ROUTE,
    VET_CLIENTS_ROUTE,
    ADMIN_CLINIC_MANAGEMENT_ROUTE,
    ADMIN_USER_MANAGEMENT_ROUTE,
    ADMIN_VET_SCHEDULE_MANAGEMENT_ROUTE,
    ADMIN_HISTORY_MANAGEMENT_ROUTE,
    ROLE_USER,
    ROLE_VET,
    ROLE_ADMIN
} from "../../../../utils/consts";

export const ProfileMenuConfig = [
    {
        label: "Мои питомцы",
        path: USER_PETS_ROUTE,
        roles: [ROLE_USER],
    },
    {
        label: "Мои записи",
        path: USER_APPOINTMENTS_ROUTE,
        roles: [ROLE_USER],
    },
    {
        label: "Cпециальности",
        path: VET_PROFILE_ROUTE,
        roles: [ROLE_VET],
    },
    {
        label: "Расписание",
        path: VET_SCHEDULE_ROUTE,
        roles: [ROLE_VET],
    },
    {
        label: "Мои клиенты",
        path: VET_CLIENTS_ROUTE,
        roles: [ROLE_VET],
    },
    {
        label: "Клиники",
        path: ADMIN_CLINIC_MANAGEMENT_ROUTE,
        roles: [ROLE_ADMIN],
    },
    {
        label: "Пользователи",
        path: ADMIN_USER_MANAGEMENT_ROUTE,
        roles: [ROLE_ADMIN],
    },
    {
        label: "Расписание врачей",
        path: ADMIN_VET_SCHEDULE_MANAGEMENT_ROUTE,
        roles: [ROLE_ADMIN],
    },
    {
        label: "История",
        path: ADMIN_HISTORY_MANAGEMENT_ROUTE,   
        roles: [ROLE_ADMIN],
    }
];