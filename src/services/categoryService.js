import api from "../api/api";

const categoryService = {

    getAllCategories: async () => {

        const response = await api.get("/Category");

        return response.data;

    },

};

export default categoryService;