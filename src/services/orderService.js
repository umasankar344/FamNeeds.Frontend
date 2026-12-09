import api from "../api/api";

const orderService = {

    placeOrder: async (orderData) => {
        const response = await api.post(
            "/Order/place",
            orderData
        );

        return response.data;
    },

    getOrder: async (orderId) => {
        const response = await api.get(
            `/Order/${orderId}`
        );

        return response.data;
    },

    getUserOrders: async (userId) => {
        const response = await api.get(
            `/Order/user/${userId}`
        );

        return response.data;
    },

    cancelOrder: async (orderId) => {
        const response = await api.put(
            `/Order/cancel/${orderId}`
        );

        return response.data;
    }
};

export default orderService;