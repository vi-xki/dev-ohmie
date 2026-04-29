import axios from "axios";


export const login = async (email: string, password: string) => {
    console.log(email, password);
    try {
        const response = await axios.post(process.env.NEXT_PUBLIC_API_BASE_URL + "/login", { email, password });
        return response.data;
    } catch (error) {
        return error;
    }
}

export const register = async (email: string) => {
    console.log(email);
    try {
        const response = await axios.post(process.env.NEXT_PUBLIC_API_BASE_URL + "/register", { email });
        return response.data;
    } catch (error) {
        return error;
    }
}
