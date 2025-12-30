<template>
  <div class="main">
    <img
      style="background-size: 100% 100%;
  position: fixed;
  width: 100vw;
  height: 100vh;
  left: 0;
  top: 0;"
      src="http://localhost:8080/static/cover2.jpg"
      alt=""
    />
    <div style="z-index: 2;">
      <h1 style="position: relative;margin-left: 50%;">新用户注册</h1>
      <el-form :model="form" label-width="80px" style="margin-top: 30px;">
        <el-form-item label="用户名">
          <el-input
            v-model="form.userName"
            placeholder="用户名将作为初始昵称"
          ></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input type="password" v-model="form.password"></el-input>
        </el-form-item>
        <el-form-item label="兴趣">
          <!-- <el-checkbox-group v-model="form.selectedKeywords">
          <el-checkbox v-for="item in keywords" :label="item"></el-checkbox>
        </el-checkbox-group> -->
          <div class="block">
            <!-- <span class="demonstration">默认显示所有Tag</span> -->
            <el-cascader
              style="width:49.5%"
              :options="options"
              :props="props"
              clearable
              v-model="form.selectedKeywords"
            ></el-cascader>
            <el-select
              style="width:49.5%"
              v-model="form.userIpt"
              multiple
              filterable
              allow-create
              default-first-option
              placeholder="没有感兴趣的？直接输入！"
            >
              <el-option
                disabled
                key="在输入框内输入即可"
                label="在输入框内输入即可"
                value="在输入框内输入即可"
              >
              </el-option>
            </el-select>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">注册</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
import { options } from "@/assets/json/options.json";
export default {
  name: "register",
  data() {
    return {
      props: { multiple: true },
      options: options,
      form: {
        userName: "",
        password: "",
        selectedKeywords: [],
        userIpt: []
      }
    };
  },
  methods: {
    showmsg(type, data) {
      this.$message({
        message: data,
        type: type,
        center: true
      });
    },

    async checkName() {
      let flag = true;
      await get("/api/checkName", {
        userName: this.form.userName
      })
        .then(res => {
          if (res.data.status === 200) {
            flag = false;
          } else {
            this.showmsg("error", res.data.message);
          }
        })
        .catch();
      return flag;
    },
    async submitForm() {
      // console.log(this.form.selectedKeywords);
      //取出第三项
      let userKeywrods = [];
      this.form.selectedKeywords.forEach(element => {
        userKeywrods.push(element[2]);
      });
      // 提交表单的逻辑;
      const isExit = await this.checkName();
      if (isExit) {
        return;
      } else {
        await post("/api/register", {
          userName: this.form.userName,
          password: this.form.password,
          keywords: this.form.userIpt.concat(userKeywrods)
        })
          .then(res => {
            console.log(res);
            if (res.data.status === 200) {
              this.showmsg("success", res.data.message);
              this.$router.push("/login");
            } else {
              this.showmsg("error", res.data.message);
            }
          })
          .catch();
      }
    }
  }
};
</script>

<style>
.backImg {
  background-size: 100% 100%;
  position: fixed;
  width: 100vw;
  height: 100vh;
  left: 0;
  top: 0;
}

.main {
  margin: auto;
  width: 50%;
}
</style>
