import api from "../api/api";

const addressService = {

    getUserAddresses: async (userId) => {
        const response = await api.get(`/Address/User/${userId}`);
        return response.data;
    },

    getAddressById: async (id) => {
        const response = await api.get(`/Address/${id}`);
        return response.data;
    },

    getDefaultAddress: async (userId) => {
        const response = await api.get(`/Address/Default/${userId}`);
        return response.data;
    },

    createAddress: async (addressData) => {
        const response = await api.post(
            "/Address",
            addressData
        );

        return response.data;
    },

    updateAddress: async (id, addressData) => {
        const response = await api.put(
            `/Address/${id}`,
            addressData
        );

        return response.data;
    },

    setDefaultAddress: async (id) => {
        const response = await api.put(
            `/Address/SetDefault/${id}`
        );

        return response.data;
    },

    deleteAddress: async (id) => {
        const response = await api.delete(
            `/Address/${id}`
        );

        return response.data;
    }
};

export default addressService;