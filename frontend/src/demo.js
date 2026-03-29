const axios = require("axios");

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

const testBackend = async () => {
  try {
    const res = await API.get("/test");
    console.log(res.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

testBackend();
