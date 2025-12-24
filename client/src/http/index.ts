import axios, { InternalAxiosRequestConfig } from "axios";

const $host = axios.create({
    baseURL: import.meta.env.VITE_REACT_APP_API_URL,
    withCredentials: true,
})

const $authHost = axios.create({
    baseURL: import.meta.env.VITE_REACT_APP_API_URL,
    withCredentials: true,
})

const authInterceptor = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    if (config.headers && typeof config.headers.set === 'function') {
        config.headers.set('Authorization',
            `Bearer ${localStorage.getItem('accessToken')}`)
    } else if (config.headers) {
        (config.headers as Record<string, string>)['Authorization'] =
            `Bearer ${localStorage.getItem('accessToken')}`;
    }
    return config;
}

$authHost.interceptors.request.use(authInterceptor)

export {
    $host,
    $authHost
}