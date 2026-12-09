import api from "../api/api";

const paymentService = {

    processPayment: async (paymentData) => {
        const response = await api.post(
            "/Payment/process",
            paymentData
        );

        return response.data;
    },

    getPaymentByOrder: async (orderId) => {
        const response = await api.get(
            `/Payment/order/${orderId}`
        );

        return response.data;
    },

    getUserPayments: async (userId) => {
        const response = await api.get(
            `/Payment/user/${userId}`
        );

        return response.data;
    }
};

export default paymentService;