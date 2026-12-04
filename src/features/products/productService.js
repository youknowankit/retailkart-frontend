
import api from "../../services/api";

export const getProducts = async ({
    page = 1,
    limit = 10,
    category,
    search,
    sort = "newest",
} = {}) => {
    const response = await api.get("/products", {
        params: {
            page,
            limit,
            ...(category && { category }),
            ...(search && { search }),
            sort,
        },
    });

    return response.data.data;
};


export const getProductBySlug = async (slug) => {
    const response = await api.get(`/products/slug/${slug}`);

    return response.data.data;
};
