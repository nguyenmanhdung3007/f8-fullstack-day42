import axios from "axios";

const httpRequest = axios.create({
  baseURL: "https://api01.f8team.dev/api",
});

// interceptors request (chặn gửi đi)
httpRequest.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("accessToken");

  if (accessToken) {
    // đính accesstoken vào authorization của headers trong config gửi đi
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// interceptor response (chặn phản hồi)
httpRequest.interceptors.response.use((response) => {
  return response.data;
});

export default httpRequest;
