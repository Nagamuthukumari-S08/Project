import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// import API from "./api/axios";

// const testBackend = async () => {
//   try {
//     const res = await API.get("/test");
//     console.log(res.data);
//   } catch (err) {
//     console.error(err.response?.data || err.message);
//   }
// };

// testBackend();