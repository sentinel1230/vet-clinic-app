import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../main";
import { observer } from "mobx-react-lite";
import PrivateRoute from "./PrivateRoute";

import Auth from "../pages/auth/Auth";
import Main from "../pages/main/Main";
import Services from "../pages/services/Services";
import ServicesDetails from "../pages/services/servicesDeatils/ServicesDetails";

import Profile from "../pages/profile/Profile";
import UserProfile from "../pages/profile/userProfile/UserProfile";
import UserAppointments from "../pages/profile/userProfile/userAppointments/UserAppointments";
import UserPets from "../pages/profile/userProfile/userPets/UserPets";

import VetProfile from "../pages/profile/vetProfile/VetProfile";
import VetSchedule from "../pages/profile/vetProfile/vetSchedule/VetSchedule";
import VetClients from "../pages/profile/vetProfile/vetClients/VetClients";

import AdminClinicManagement from "../pages/profile/adminProfile/adminClinicManagement/AdminClinicManagement";
import AdminUserManagement from "../pages/profile/adminProfile/adminUserManagement/AdminUserManagement";
import AdminVetScheduleManagement from "../pages/profile/adminProfile/adminVetScheduleManagement/AdminVetScheduleManagement";

import {
    LOGIN_ROUTE,
    REGISTRATION_ROUTE,
    MAIN_ROUTE,
    SERVICES_ROUTE,
    SERVICES_DETAILS_ROUTE,
    PROFILE_ROUTE,
    ADMIN_PROFILE_ROUTE,
    ADMIN_CLINIC_MANAGEMENT_ROUTE,
    ADMIN_USER_MANAGEMENT_ROUTE,
    ADMIN_VET_SCHEDULE_MANAGEMENT_ROUTE,
    ADMIN_HISTORY_MANAGEMENT_ROUTE,
    VET_PROFILE_ROUTE,
    VET_SCHEDULE_ROUTE,
    VET_CLIENTS_ROUTE,
    USER_PETS_ROUTE,
    USER_APPOINTMENTS_ROUTE,
    ROLE_ADMIN,
    ROLE_USER,
    ROLE_VET,
    USER_PROFILE_ROUTE
} from "../utils/consts";
import AdminHistoryManagement from "../pages/profile/adminProfile/adminHistoryManagement/AdminHistoryManagement";

const AppRouter = observer(() => {
    const { userData } = useContext(Context);

    const getDefaultRedirect = () => {
        const role = userData?.user?.role;

        switch (role) {
            case ROLE_ADMIN:
                return <Navigate to={ADMIN_PROFILE_ROUTE} replace />;

            case ROLE_VET:
                return <Navigate to={VET_PROFILE_ROUTE} replace />;

            case ROLE_USER:
                return <Navigate to={USER_PETS_ROUTE} replace />;

            default:
                return <Navigate to={PROFILE_ROUTE} replace />;
        }
    };

    return (
        <Routes>
            <Route
                path={PROFILE_ROUTE + "/*"}
                element={
                    <PrivateRoute isAuth={userData.isAuth}>
                        <Profile />
                    </PrivateRoute>
                }
            >
                <Route index element={getDefaultRedirect()} />

                <Route
                    path={USER_PROFILE_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_USER]}
                        userRole={userData?.user?.role}
                    >
                        <UserProfile />
                    </PrivateRoute>}
                />
                <Route
                    path={USER_APPOINTMENTS_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_USER]}
                        userRole={userData?.user?.role}
                    >
                        <UserAppointments />
                    </PrivateRoute>}
                />
                <Route
                    path={USER_PETS_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_USER]}
                        userRole={userData?.user?.role}
                    >
                        <UserPets />
                    </PrivateRoute>}
                />

                <Route
                    path={VET_PROFILE_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_VET]}
                        userRole={userData?.user?.role}
                    >
                        <VetProfile />
                    </PrivateRoute>}
                />
                <Route
                    path={VET_SCHEDULE_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_VET]}
                        userRole={userData?.user?.role}
                    >
                        <VetSchedule />
                    </PrivateRoute>}
                />
                <Route
                    path={VET_CLIENTS_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_VET]}
                        userRole={userData?.user?.role}
                    >
                        <VetClients />
                    </PrivateRoute>}
                />
                <Route
                    path={ADMIN_CLINIC_MANAGEMENT_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_ADMIN]}
                        userRole={userData?.user?.role}
                    >
                        <AdminClinicManagement />
                    </PrivateRoute>}
                />
                <Route
                    path={ADMIN_USER_MANAGEMENT_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_ADMIN]}
                        userRole={userData?.user?.role}
                    >
                        <AdminUserManagement />
                    </PrivateRoute>}
                />
                <Route
                    path={ADMIN_VET_SCHEDULE_MANAGEMENT_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_ADMIN]}
                        userRole={userData?.user?.role}
                    >
                        <AdminVetScheduleManagement />
                    </PrivateRoute>}
                />
                <Route
                    path={ADMIN_HISTORY_MANAGEMENT_ROUTE}
                    element={<PrivateRoute
                        isAuth={userData.isAuth}
                        allowedRoles={[ROLE_ADMIN]}
                        userRole={userData?.user?.role}
                    >
                        <AdminHistoryManagement />
                    </PrivateRoute>}
                />
            </Route>

            <Route path={LOGIN_ROUTE} element={<Auth />} />
            <Route path={REGISTRATION_ROUTE} element={<Auth />} />
            <Route path={MAIN_ROUTE} element={<Main />} />
            <Route path={SERVICES_ROUTE} element={<Services />} />
            <Route path={SERVICES_DETAILS_ROUTE} element={<ServicesDetails />} />

            {
                userData.isAuth
                    ? <Route path="*" element={<Navigate to={PROFILE_ROUTE} replace />} />
                    : <Route path="*" element={<Navigate to={MAIN_ROUTE} replace />} />
            }
        </Routes >
    );
});

export default AppRouter;
