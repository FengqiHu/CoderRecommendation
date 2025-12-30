// import axios from "axios";

// //配置接口地址
// const BASE = "http://localhost:8888";

// axios.defaults.withCredentials = true;
// //设置拦截器，在每个请求头中加入Token
// axios.interceptors.request.use(
//   config => {
//     console.log(localStorage.getItem("token"));
//     if (localStorage.getItem("token")) {
//       console.log("token");
//       config.headers["Token"] = sessionStorage.getItem("token");
//     }
//     return config;
//   },
//   error => {
//     console.log();
//     return Promise.reject(error);
//   }
// );
// export default {
//   name: "axios_config",
//   //暴露出接口地址，给各个接口文件调用
//   BASE: BASE
// };
