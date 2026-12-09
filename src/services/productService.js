import api from "../api/api";

const productService = {

    getAllProducts: async () => {

        const response = await api.get("/Product");

        return response.data;

    },

    getProductById: async (id) => {

        const response = await api.get(`/Product/${id}`);

        return response.data;

    }

};

export default productService;