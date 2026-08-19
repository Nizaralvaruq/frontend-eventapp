import axios from "axios";
import Cookies from "js-cookie";

const ApiURI = (import.meta as any).env.VITE_API_URI

const instance = axios.create({
    baseURL: ApiURI + "/api",
});

const CustomFetch = instance;
CustomFetch.interceptors.request.use((config) => {
        const token = Cookies.get('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config
    })

export default CustomFetch;