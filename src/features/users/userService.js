import api from "../../services/api";

export const updateUserProfile = async (profileData) => {
    const response = await api.patch("/users/me", profileData);
    return response.data;
};