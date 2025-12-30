import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3333",
  timeout: 10000
});
//设置拦截器，在每个请求头中加入Token
instance.interceptors.request.use(
  config => {
    if (localStorage.getItem("token") && config.url !== "/api/login") {
      config.headers.Authorization = "Bearer " + localStorage.getItem("token");
    }
    return config;
  },
  error => {
    console.log();
    return Promise.reject(error);
  }
);
var that = this;
//拦截设置，没有登陆直接跳转
instance.interceptors.response.use(
  response => {
    // 登录失效
    if (response.data.code === "606") {
      window.location.href = "http://localhost:8080/login";
      // source.cancel("登录信息已过期"); // 取消其他正在进行的请求
    }
    return response;
  },
  error => {
    if (instance.isCancel(error)) {
      // 取消请求的情况下，终端Promise调用链
      return new Promise(() => {});
    } else {
      return Promise.reject(error);
    }
  }
);
export const get = (url, params = {}) => {
  return new Promise((resolve, reject) => {
    instance.get(url, { params }).then(
      res => {
        resolve(res);
      },
      err => {
        reject(err);
      }
    );
  });
};

export const post = (url, data = {}) => {
  return new Promise((resolve, reject) => {
    instance.post(url, data).then(
      res => {
        resolve(res);
      },
      err => {
        reject(err);
      }
    );
  });
};
