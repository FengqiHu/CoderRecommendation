import Vue from "vue";
import Vuex from "vuex";
Vue.use(Vuex);
const store = new Vuex.Store({
  state: {
    token: localStorage.getItem("token")
  },
  getters: {
    getToken(state) {
      return state.token;
    }
  },

  mutations: {
    setToken(state, userToken) {
      localStorage.setItem("token", userToken);
      // 删除token
      // localStorage.removeItem("token");
    }
  }
});

export default store;
