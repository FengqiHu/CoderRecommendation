import Vue from "vue";
import router from "./router";
import App from "./App.vue";
import VueAwesomeSwiper from "vue-awesome-swiper";
import axios from "axios";
import ElementUI from "element-ui";
import "@/assets/styles/css/base.css";
import "@/assets/styles/css/border.css";
import "@/assets/styles/iconfont/iconfont.css";
import "swiper/dist/css/swiper.css";
import "element-ui/lib/theme-chalk/index.css";
import store from "./store";
Vue.use(ElementUI);
Vue.prototype.$axios = axios;
Vue.config.productionTip = false;
Vue.use(VueAwesomeSwiper);
// Vue.use(store);
new Vue({
  el: "#app",
  router,
  store,
  render: h => h(App)
});
