import api from "../api/api";

const authService = {

    login: async (email, password) => {

        const response = await api.post(
            "/Auth/login",
            {
                email,
                password
            }
        );

        return response.data;

    },


    register: async (registerData) => {

        const response = await api.post(
            "/Auth/register",
            registerData
        );

        return response.data;

    }

};

export default authService;