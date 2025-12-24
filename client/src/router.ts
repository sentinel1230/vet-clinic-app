import Auth from "./pages/auth/Auth";
import Main from "./pages/main/Main";

import Services from "./pages/services/Services"
import ServicesDetails from "./pages/services/servicesDeatils/ServicesDetails";

import {
    LOGIN_ROUTE,
    REGISTRATION_ROUTE,
    MAIN_ROUTE,
    SERVICES_ROUTE,
    SERVICES_DETAILS_ROUTE,
    
} from "./utils/consts";

export const publicRoutes = [
    {
        path: LOGIN_ROUTE,
        Component: Auth
    },
    {
        path: REGISTRATION_ROUTE,
        Component: Auth
    },
    {
        path: MAIN_ROUTE,
        Component: Main
    },
    {
        path: SERVICES_ROUTE,
        Component: Services
    },
    {
        path: SERVICES_DETAILS_ROUTE,
        Component: ServicesDetails
    }
]