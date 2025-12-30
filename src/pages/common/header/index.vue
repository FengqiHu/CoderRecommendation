<template>
  <div class="headerWrapper">
    <nav class="header">
      <ul class="headerList headerLeft">
        <li>
          <a>
            <img
              src="@/assets/img/common/header/spring-logo.png"
              style="margin-top: 10px;height: 23px;"
            />
          </a>
        </li>
        <li v-for="(item, index) in listLeft" :key="index">
          <router-link :to="item.topnavLink" class="topnavDiv" tag="div">{{
            item.name
          }}</router-link>
        </li>
      </ul>
      <ul class="headerList headerRight">
        <li>
          <div class="searchWrapper" style="margin-top: 6px;">
            <input
              class="searchText"
              v-model="searchQuery"
              v-on:keyup.enter="search"
              placeholder="搜HandsomeSystem"
            />
            <div class="searchButtonWrapper">
              <span class="iconfont serchButton">&#xe61b;</span>
            </div>
          </div>
        </li>
        <!-- <li>
          <a> <span class="iconfont writeBlogIcon">&#xe629;</span>写博客 </a>
        </li>
        <li>
          <a> <span class="iconfont makeMoneyIcon">&#xe62a;</span>赚零钱 </a>
        </li>
        <li>
          <a> <span class="iconfont uploadResourceIcon">&#xe623;</span>消息 </a>
        </li> -->
        <li style="line-height: 40px;">
          <img
            style="cursor: pointer;margin: 0;"
            class="headImg"
            src="@/assets/img/common/header/headImg.png"
            @click="gotoUserCenter"
          />
          <span
            class="iconfont headImgIcon"
            @mouseenter="userActive()"
            @mouseleave="userDefault()"
            @click="userActive()"
            >&#xe600;</span
          >

          <div
            class="userControl"
            @mouseenter="userActive()"
            @mouseleave="userDefault()"
            v-show="userVisible"
          >
            <ul class="userConList">
              <li
                class="userItem"
                v-for="(item, index) of userConList"
                :key="index"
                style="line-height: 40px;"
              >
                <a class="itemLink" :href="item.link">
                  <span class="icon iconfont" v-html="item.icon"></span>
                  <span class="itemText">{{ item.text }}</span>
                </a>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  name: "Header",
  data() {
    return {
      searchQuery: "",
      listLeft: [
        { name: "首页", topnavLink: "/index" },
        // { name: "博客", topnavLink: "/blog" },
        // { name: "学院", topnavLink: "/edu" },
        // { name: "下载", topnavLink: "/download" },
        // { name: "图文课", topnavLink: "/course" },
        // { name: "论坛", topnavLink: "/bbs" },
        { name: "微信小程序", topnavLink: "/app" }
        // { name: "问答", topnavLink: "/ask" },
        // { name: "商城", topnavLink: "/mall" },
        // { name: "活动", topnavLink: "/activity" },
        // { name: "招聘", topnavLink: "/job" }
      ],
      userConList: [
        { icon: "&#xe664;", link: "/userCenter", text: "个人中心" },
        // { icon: "&#xe67b;", link: "", text: "帐号设置" },
        // { icon: "&#xe603;", link: "", text: "我的博客" },
        // { icon: "&#xe646;", link: "", text: "管理博客" },
        // { icon: "&#xe601;", link: "", text: "我的学院" },
        // { icon: "&#xe604;", link: "", text: "我的下载" },
        // { icon: "&#xe62a;", link: "", text: "我的C币" },
        // { icon: "&#xe667;", link: "", text: "订单中心" },
        // { icon: "&#xe77c;", link: "", text: "帮助" },
        { icon: "&#xe69c;", link: "/login", text: "退出" }
      ],
      userVisible: false
    };
  },
  methods: {
    search() {
      console.log(this.searchQuery);
      this.$emit("search", this.searchQuery);
    },
    gotoUserCenter() {
      this.$router.push("/userCenter");
    },
    userActive() {
      this.userVisible = true;
      $(".headImgIcon").css("transition", "transform 0.5s");
      $(".headImgIcon").css("transform", "rotate(180deg)");
    },
    userDefault() {
      this.userVisible = false;
      $(".headImgIcon").css("transition", "transform 0.5s");
      $(".headImgIcon").css("transform", "rotate(0deg)");
    }
  }
};
</script>
<style lang="stylus" scoped>
@import '~@/assets/styles/mixins.styl'
</style>
<style scoped>
ul > li {
  margin: 0;
}
/* img{
  margin: 0 !important;
} */
.router-link-active {
  color: #ffd900;
  border-bottom: 2px solid #ffd900;
}
.headerWrapper {
  height: 40px;
  min-width: 1200px;
  width: 100%;
  font-size: 14px;
  background: url("~@/assets/img/common/header/header-spring.jpg") repeat-x;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
}
.headerWrapper .header {
  display: flex;
  height: 100%;
  margin: 0 52px;
}
.headerWrapper .header .headerLeft {
  flex: 7;
}
.headerWrapper .header .headerLeft li {
  height: 40px;
  padding: 0 8px;
  float: left;
  text-align: center;
  color: #fff;
  cursor: pointer;
}
.headerWrapper .header .headerLeft li:hover {
  color: #ffd900;
}
.headerWrapper .header .headerLeft li .topnavDiv {
  height: 38px;
  line-height: 38px;
}
.headerWrapper .header .headerRight {
  flex: 4;
  position: relative;
  top: 0;
  left: 0;
}
.headerWrapper .header .headerRight li {
  height: 100%;
  padding: 0 8px;
  float: left;
  text-align: center;
}
.headerWrapper .header .headerRight li:hover {
  color: #ca0c16;
}
.headerWrapper .header .headerRight li a {
  height: 26px;
  line-height: 26px;
  color: #fff;
  font-size: 14px;
}
.headerWrapper .header .headerRight li a:hover {
  color: #ffd900;
}
.headerWrapper .header .headerRight li a .iconfont {
  font-size: 16px;
  margin-right: 3px;
}
.headerWrapper .header .headerRight li a .writeBlogIcon {
  color: #ca0c16;
}
.headerWrapper .header .headerRight li a .makeMoneyIcon {
  color: #ffa500;
}
.headerWrapper .header .headerRight li a .uploadResourceIcon {
  color: #fff;
  font-weight: 600;
}
.headerWrapper .header .headerRight li:first-child {
  padding: 0;
}
.headerWrapper .header .headerRight li .searchWrapper {
  width: 160px;
  height: 26px;
  border: 1px solid #ccc;
  border-radius: 4px;
  color: #aaa;
  background: #fff;
}
.headerWrapper .header .headerRight li .searchWrapper .searchText {
  color: #4d4d4d;
  float: left;
  width: 122px;
  padding: 4px 0 4px 7px;
  border: 0;
  height: 18px;
  border-radius: 10px;
}
.headerWrapper
  .header
  .headerRight
  li
  .searchWrapper
  input::-webkit-input-placeholder {
  /* placeholder颜色 */
  color: #ccc;
}
.headerWrapper .header .headerRight li .searchWrapper .searchButtonWrapper {
  height: 100%;
  width: 30px;
  float: right;
}
.headerWrapper
  .header
  .headerRight
  li
  .searchWrapper
  .searchButtonWrapper
  .serchButton {
  font-size: 20px;
  height: 100%;
  line-height: 100%;
}
.headerWrapper .header .headerRight li .loginCenter {
  width: 26px;
  height: 40px;
  line-height: 40px;
}
.headerWrapper .header .headerRight li .loginCenter .headImg {
  width: 26px;
  height: auto;
  background: #fff;
  border-radius: 50%;
}
.headerWrapper .header .headerRight li .headImgIcon {
  color: #fff;
  font-size: 10px;
  position: absolute;
  right: 24px;
  width: 16px;
  height: 40px;
  line-height: 40px;
  cursor: default;
}
.headerWrapper .header .headerRight li .userControl {
  position: absolute;
  top: 40px;
  right: 10px;
  z-index: 99999;
  background: url("~@/assets/img/common/header/header-spring.jpg");
  border-radius: 0 0 4px 4px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.1);
  width: 124px;
  padding: 16px 0;
}
.headerWrapper .header .headerRight li .userControl .userConList .userItem {
  position: relative;
  padding: 0;
  width: 100%;
}
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem
  .itemLink {
  display: block;
  margin: 0 16px;
}
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem
  .itemLink
  .iconfont {
  position: absolute;
  left: 16px;
  font-size: 14px;
  color: #fff;
}
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem
  .itemLink
  .itemText {
  position: absolute;
  left: 40px;
}
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(4),
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(8),
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(10) {
  padding-bottom: 10px;
  border-bottom: 1px solid #e0e0e0;
}
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(5),
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(9),
.headerWrapper
  .header
  .headerRight
  li
  .userControl
  .userConList
  .userItem:nth-child(11) {
  padding-top: 10px;
}
</style>
