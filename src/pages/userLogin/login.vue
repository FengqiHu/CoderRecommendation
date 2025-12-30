<template>
  <div class="main">
    <img class="backImg" src="http://localhost:8080/static/cover2.jpg" alt="" />
    <div class="login">
      <div class="title"><span>基于用户画像的程序员论坛推荐系统</span></div>
      <div class="list">
        <el-input
          prefix-icon="el-icon-user"
          placeholder="请输入账号"
          v-model="dataFrom.userName"
        ></el-input>
      </div>
      <div class="list">
        <el-input
          prefix-icon="el-icon-unlock"
          placeholder="请输入密码"
          show-password
          v-model="dataFrom.password"
        ></el-input>
      </div>
      <div class="btn"><button @click="loginClick">登录</button></div>
      <a href="/register">还没有账号？去注册</a>
    </div>
  </div>
</template>
<script>
import { get, post } from "@/utils/request";
export default {
  name: "login",
  data() {
    return {
      dataFrom: {
        userName: "",
        password: ""
      }
    };
  },
  mounted() {},
  methods: {
    loginClick() {
      post("/api/login", {
        userName: this.dataFrom.userName,
        pwd: this.dataFrom.password
      })
        .then(res => {
          if (res.data.status === 200) {
            this.$store.commit("setToken", res.data.token);
            this.showmsg("success", res.data.message);
            this.$router.push("/userCenter");
          } else {
            this.showmsg("error", res.data.message);
          }
        })
        .catch();
    },
    showmsg(type, data) {
      this.$message({
        message: data,
        type: type,
        center: true
      });
    }
  }
};
</script>
<style scoped>
.backImg {
  background-size: 100% 100%;
  /* position: fixed; */
  width: 100vw;
  height: 100vh;
  left: 0;
  top: 0;
}
.login {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid #ccc;
  background: rgba(255, 255, 255, 0.6);
  width: 20%;
  padding: 20px 20px 25px 20px;
}
.login .title {
  text-align: center;
  padding-bottom: 5px;
}
.login .title span {
  font-size: 30px;
  color: #000;
}

.login .list {
  display: flex;
  align-items: center;
  padding: 8px 0;
}
.login .list input {
  border-radius: 3px;
  border: none;
  outline: none;
  color: #999;
  border: 1px solid #bdbdbd;
  font-size: 14px;
  line-height: 35px;
  padding: 0 10px;
  display: block;
  box-sizing: border-box;
  flex: 7;
}

.btn {
  display: flex;
  justify-content: flex-end;
  padding-top: 5px;
}
.btn button {
  font-size: 13px;
  color: #fff;
  background: #46b5ff;
  outline: none;
  border: none;
  line-height: 35px;
  padding: 0 20px;
  display: inline-block;
  flex: 1;
  cursor: pointer;
}
</style>
