import api from "./api";

export const loginUser = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  localStorage.setItem("auth", JSON.stringify(res.data));
  return res.data;
};

export const registerUser = async (name, email, password) => {
  const res = await api.post("/auth/register", {
    name,
    email,
    password
  });
  localStorage.setItem("auth", JSON.stringify(res.data));
  return res.data;
};

export const logoutUser = () => {
  localStorage.removeItem("auth");
};
