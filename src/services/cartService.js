import api from "../api/api";

const cartService = {
    getCart: async (userId) => {
        const response = await api.get(`/Cart/${userId}`);
        return response.data;
    },

    addToCart: async (productId, quantity) => {
        const response = await api.post("/Cart/Add", {
            productId: productId,
            quantity: quantity
        });

        return response.data;
    },

    updateCartItem: async (cartItemId, quantity) => {
        const response = await api.put(
            `/Cart/Quantity/${cartItemId}`,
            {
                quantity: quantity
            }
        );

        return response.data;
    },

    removeCartItem: async (cartItemId) => {
        const response = await api.delete(
            `/Cart/Item/${cartItemId}`
        );

        return response.data;
    },

    clearCart: async (userId) => {
        const response = await api.delete(
            `/Cart/Clear/${userId}`
        );

        return response.data;
    }
};

export default cartService;