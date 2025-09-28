import axiosInstance from "./axiosInstance";

export const loginUser = async (data) => {
  try {
    const response = await axiosInstance.post("/users/login", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};

export const registerUser = async (data) => {
  try {
    const response = await axiosInstance.post("/users/register", data);
    return response;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};
