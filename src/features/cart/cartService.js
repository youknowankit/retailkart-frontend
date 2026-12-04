
import api from "../../services/api";

export const getCart = async () => {
    const response = await api.get("/cart");
    return response.data.data;
};

export const addCartItem = async (product, quantity = 1) => {
    const response = await api.post("/cart/items", {
        product,
        quantity,
    });

    return response.data.data;
};

export const updateCartItem = async (productId, quantity) => {
    const response = await api.patch(`/cart/items/${productId}`, {
        quantity,
    });

    return response.data.data;
};

export const removeCartItem = async (productId) => {
    const response = await api.delete(`/cart/items/${productId}`);
    return response.data.data;
};
