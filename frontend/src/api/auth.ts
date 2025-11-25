import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function login(username: string, password: string) {
  const res = await axios.post(`${API_URL}/login`, { username, password });
  localStorage.setItem("token", res.data.access_token);
  return res.data;
}

export async function register(
  username: string,
  email: string,
  password: string
) {
  const res = await axios.post(`${API_URL}/register`, {
    username,
    email,
    password,
  });
  localStorage.setItem("token", res.data.access_token);
  return res.data;
}

export async function getProfile() {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/user`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function updateSubscriptions(categories: string[]) {
  const token = localStorage.getItem("token");
  const res = await axios.put(`${API_URL}/user/subscriptions`, categories, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
