<template>
  <div class="userInfoWrapper">
    <div class="userTab">
      <ul class="userTop">
        <li class="active" @click="tabClick($event)">
          <a class="profile">个人资料</a>
        </li>
        <li @click="tabClick($event)"><a class="favorite">我的收藏</a></li>
        <!-- <li @click="tabClick($event)"><a class="follow">我的关注</a></li> -->
        <!-- <li @click="tabClick($event)"><a class="fan">我的粉丝</a></li> -->
      </ul>
      <!-- <ul class="userBottm">
        <li><a>我的博客</a></li>
        <li><a>我的下载</a></li>
        <li><a>我的论坛</a></li>
        <li><a>我的学院</a></li>
      </ul> -->
    </div>

    <div class="userContent">
      <div>
        <div class="profileContent" v-show="profile">
          <h3 class="title">个人资料</h3>
          <div class="content">
            <div class="headerImgWrapper">
              <img src="@/assets/img/userCenter/header2.jpg" />
              <div class="modifyHeader">修改头像</div>
            </div>
            <div class="infoList">
              <div class="listTop">
                <div class="idCard">ID：{{ this.userInfo.userName }}</div>
                <div class="csdnInfo">
                  <span
                    >主页浏览量
                    <span class="number">{{ this.userInfo.Viewer }}</span></span
                  >
                  <span
                    >粉丝
                    <span class="number">{{
                      this.userInfo.Follower
                    }}</span></span
                  >
                  <span
                    >排名
                    <span class="number">{{ this.userInfo.Rank }}</span></span
                  >
                  <span
                    >文章数量
                    <span class="number">{{
                      this.userInfo.articleNum
                    }}</span></span
                  >
                  <span
                    >加入时间:
                    <span class="number">{{
                      this.userInfo.attendTime
                    }}</span></span
                  >
                </div>
              </div>
              <div class="listBottom" style="margin-top: 20px;">
                <ul>
                  <li>
                    昵称:
                    <el-input
                      :value="userInfo.nickName"
                      :disabled="editable"
                      style="width: 150px;"
                    ></el-input>
                  </li>
                </ul>
                <div class="modifyInfo" @click="changeEditable">修改资料</div>
                <el-button
                  v-if="!editable"
                  style="float: right;margin-top: 20px;"
                  @click="editInfo"
                  >确认</el-button
                >
              </div>
              <!-- <div class="box">
                <div class="left-box">
                  <div>
                    <el-button type="primary">一键获取最新文章</el-button>
                  </div>
                  <img
                    src="@/assets/img/userCenter/fake.png"
                    alt=""
                    style="margin-top: 20px;"
                  />
                </div>
                <div class="right-box">
                  <div>
                    <span style="width: 50px;">用户粉丝量所占比例</span>
                    <el-input
                      value="10%"
                      :disabled="editable"
                      style="width: 150px;"
                    ></el-input>
                  </div>
                  <div style="margin-top: 10px;">
                    <span> 用户浏览量所占比例 </span>
                    <el-input
                      value="10%"
                      :disabled="editable"
                      style="width: 150px;"
                    ></el-input>
                  </div>
                  <div style="margin-top: 10px;">
                    <span>用户关键词所占比例</span>
                    <el-input
                      value="80%"
                      :disabled="editable"
                      style="width: 150px;"
                    ></el-input>
                    <el-button>修改比例</el-button>
                  </div>
                </div>
              </div> -->
            </div>
          </div>
        </div>
        <div class="favoriteContent" v-show="favorite">
          <div class="title">
            <h3>我的喜欢与收藏</h3>
            <div class="collectionCount">
              共 <span>{{ likeAndCollectionCount }}</span
              >条
            </div>
          </div>
          <div class="content">
            <ul class="collectionList">
              <li
                class="collectionItem"
                v-for="(item, index) of likeAndCollectionList"
                :key="index"
              >
                <a
                  class="essayLink"
                  :articleId="item.articleId"
                  target="_blank"
                  @click="goContent"
                  >{{ item.articleTitle }}</a
                >
                <span class="date">{{ item.date.substring(0, 10) }}</span>
                <!-- <div class="cancel">取消</div> -->
              </li>
            </ul>
          </div>
        </div>
        <div class="followContent" v-show="follow">
          <div class="title">
            <h3>我的关注</h3>
            <div class="followCount">
              共 <span>{{ followCount }}</span
              >人
            </div>
          </div>
          <div class="content">
            <ul class="followList">
              <li
                class="followItem"
                v-for="(item, index) of followList"
                :key="index"
              >
                <a class="userLink" :href="item.link" target="_blank">
                  <img class="userImg" alt="用户头像" :src="item.imgUrl" />
                  <div class="userName">{{ item.text }}</div>
                </a>
                <div class="cancel">取消关注</div>
              </li>
            </ul>
          </div>
        </div>
        <div class="fanContent" v-show="fan">
          <div class="title">
            <h3>我的粉丝</h3>
            <div class="fanCount">
              共 <span>{{ fanCount }}</span
              >人
            </div>
          </div>
          <div class="content">
            <ul class="fanList">
              <li class="fanItem" v-for="(item, index) of fanList" :key="index">
                <a class="userLink" :href="item.link" target="_blank">
                  <img class="userImg" alt="用户头像" :src="item.imgUrl" />
                  <div class="userName">{{ item.text }}</div>
                </a>
                <div class="cancel">取消关注</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  name: "userInfoList",
  data() {
    return {
      editable: true,
      userInfo: {},
      infoList: [
        { name: "nick", text: "昵称：小鲤鱼听听" },
        { name: "name", text: "实名：李雅婷" },
        { name: "sex", text: "性别：女" },
        { name: "birth", text: "生日：1996-07-27" },
        { name: "district", text: "地区：中国 陕西省 西安市" },
        { name: "industry", text: "行业：" },
        { name: "profession", text: "职位：前端开发工程师" },
        { name: "introduction", text: "简介：" }
      ],
      likeAndCollectionList: [],
      followList: [
        {
          imgUrl: require("@/assets/img/userCenter/header.jpg"),
          text: "一只小coder",
          link: "https://me.csdn.net/u014633966"
        }
      ],
      fanList: [
        {
          imgUrl: require("@/assets/img/userCenter/header.jpg"),
          text: "粉丝昵称",
          link: "https://me.csdn.net/jjjjkkjkk"
        },
        {
          imgUrl: require("@/assets/img/userCenter/header.jpg"),
          text: "粉丝昵称",
          link: "https://me.csdn.net/jjjjkkjkk"
        },
        {
          imgUrl: require("@/assets/img/userCenter/header.jpg"),
          text: "粉丝昵称",
          link: "https://me.csdn.net/jjjjkkjkk"
        }
      ],
      profile: true,
      favorite: false,
      follow: false,
      fan: false,
      likeAndCollectionCount: 0,
      followCount: 3,
      fanCount: 3
    };
  },
  created() {
    if (this.$store.getters.getToken !== "") {
      let token = this.$store.getters.getToken;
      this.isLogin = true;
      get("/my/getInfo", { token }).then(response => {
        console.log(response);
        this.userInfo = response.data.data[0];
      });
    }
  },

  methods: {
    goContent(e) {
      const articleId = e.target.getAttribute("articleId");
      this.$router.push({ path: "/article", query: { articleId: articleId } });
      // console.log(articleId);
    },
    //编辑资料
    changeEditable() {
      this.editable = !this.editable;
    },
    editInfo() {
      this.editable = !this.editable;
      console.log(123);
    },
    goLogin() {
      this.$router.push("/login");
      console.log(123);
    },
    tabClick(e) {
      var className = $(e.target).attr("class");
      if (className === "profile") {
        this.profile = true;
        this.favorite = false;
        this.follow = false;
        this.fan = false;
        $(".profile")
          .parent()
          .addClass("active");
        $(".favorite")
          .parent()
          .removeClass("active");
        $(".follow")
          .parent()
          .removeClass("active");
        $(".fan")
          .parent()
          .removeClass("active");
      }
      if (className === "favorite") {
        this.profile = false;
        this.favorite = true;
        this.follow = false;
        this.fan = false;
        $(".profile")
          .parent()
          .removeClass("active");
        $(".favorite")
          .parent()
          .addClass("active");
        $(".follow")
          .parent()
          .removeClass("active");
        $(".fan")
          .parent()
          .removeClass("active");
        get("/api/getLikeAndCollectionList")
          .then(response => {
            console.log(response);
            this.likeAndCollectionList = response.data.data;
            this.likeAndCollectionCount = response.data.data.length;
          })
          .catch(response => {
            console.log(response);
          });
      }
      if (className === "follow") {
        this.profile = false;
        this.favorite = false;
        this.follow = true;
        this.fan = false;
        $(".profile")
          .parent()
          .removeClass("active");
        $(".favorite")
          .parent()
          .removeClass("active");
        $(".follow")
          .parent()
          .addClass("active");
        $(".fan")
          .parent()
          .removeClass("active");
      }
    }
  }
};
</script>

<style lang="stylus" scoped>
@import '~@/assets/styles/mixins.styl'
</style>
<style>
.box {
  margin-top: 20px;
  width: 100%;
  height: 300px;
  /* background: dasrkgray; */
}
.left-box,
.right-box {
  width: 50%;
  height: 100%;
  float: left;
}
.left-box {
  /* background: red; */
}
.right-box {
  /* background: green; */
}
.number {
  color: #222226;
  font-weight: 600;
  font-size: 20px !important;
  line-height: 24px;
  margin-right: 4px;
}
.userInfoWrapper {
  width: 1200px;
  margin: 0 auto;
  height: 90%;
  margin-top: 16px;
  position: relative;
}
.userInfoWrapper .userTab {
  position: absolute;
  left: 0;
  top: 0;
  width: 199px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
}
.userInfoWrapper .userTab ul {
  background: #fff;
}
.userInfoWrapper .userTab ul li {
  width: 100%;
  color: #4d4d4d;
  padding-left: 16px;
  box-sizing: border-box;
}
.userInfoWrapper .userTab ul li a {
  font-size: 14px;
  color: inherit;
  display: inline-block;
  height: 36px;
  line-height: 36px;
  width: 100%;
}
.userInfoWrapper .userTab ul li:hover {
  background: #fde3e4;
  color: #ca0c16;
}
.userInfoWrapper .userTab ul .active {
  background: #b20b13 !important;
  color: #fff !important;
}
.userInfoWrapper .userTab .userTop {
  border-bottom: 1px solid #e9eaeb;
}
.userInfoWrapper .userContent {
  position: absolute;
  right: 0;
  top: 0;
  width: 936px;
  margin-left: 200px;
  background-color: #fff;
  min-height: 95%;
  padding: 0 32px 30px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  min-height: 520px;
}
.content {
  margin: 0 !important;
}
.userInfoWrapper .userContent .profileContent .title {
  font-size: 20px;
  color: #3d3d3d;
  height: 90px;
  line-height: 90px;
  border-bottom: 1px solid #e0e0e0;
}
.userInfoWrapper .userContent .profileContent .content {
  position: relative;
}
.userInfoWrapper .userContent .profileContent .content .headerImgWrapper {
  width: 100px;
  height: 143px;
  margin-right: 16px;
  position: absolute;
  top: 0;
  left: 0;
}
.userInfoWrapper .userContent .profileContent .content .headerImgWrapper img {
  width: 100px;
  height: 100;
  border-radius: 50%;
  margin: 16px auto 0 auto;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .headerImgWrapper
  .modifyHeader {
  text-align: center;
  font-size: 14px;
  color: #3399ea;
  margin-top: 8px;
  cursor: pointer;
}
.userInfoWrapper .userContent .profileContent .content .infoList {
  width: 820px;
  position: absolute;
  right: 0;
  top: 0;
}
.userInfoWrapper .userContent .profileContent .content .infoList .listTop {
  margin-top: 16px;
  border-bottom: 1px solid #e0e0e0;
  position: relative;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .idCard {
  font-size: 14px;
  color: #999;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .csdnInfo {
  margin-top: 8px;
  margin-bottom: 16px;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .csdnInfo
  span {
  margin-right: 16px;
  color: #4d4d4d;
  font-size: 14px;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .csdnInfo
  .splits {
  color: #ccc;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .csdnInfo
  a {
  font-size: 14px;
  color: #3399ea;
  margin: 0;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .userHome {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 14px;
  color: #3399ea;
  padding-right: 9.3px;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listTop
  .userHome
  .iconfont {
  font-size: 14px;
}
.userInfoWrapper .userContent .profileContent .content .infoList .listBottom {
  position: relative;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listBottom
  ul
  li {
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  color: #4d4d4d;
}
.userInfoWrapper
  .userContent
  .profileContent
  .content
  .infoList
  .listBottom
  .modifyInfo {
  position: absolute;
  top: 0;
  right: 0;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  color: #3399ea;
  cursor: pointer;
}
.userInfoWrapper .userContent .favoriteContent .title {
  position: relative;
  height: 90px;
  line-height: 90px;
  border-bottom: 1px solid #e0e0e0;
}
.userInfoWrapper .userContent .favoriteContent .title h3 {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 20px;
  color: #3d3d3d;
  font-weight: 700;
}
.userInfoWrapper .userContent .favoriteContent .title .collectionCount {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 14px;
  color: #4d4d4d;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .collectionList
  .collectionItem {
  padding: 16px 0;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .collectionList
  .collectionItem
  .essayLink {
  width: 78%;
  line-height: 24px;
  color: #4d4d4d;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .collectionList
  .collectionItem
  .date {
  width: 13%;
  text-align: right;
  margin-left: 10px;
  color: #ccc;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .collectionList
  .collectionItem
  .cancel {
  width: 8%;
  text-align: center;
  color: #999;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .collectionList
  .collectionItem:last-child {
  border-bottom: none;
}
.userInfoWrapper .userContent .favoriteContent .content .paginationWrapper {
  text-align: center;
  margin-top: 30px;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .paginationWrapper
  .pagination {
  display: inline-block;
  padding: 0;
  margin: 0;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .paginationWrapper
  .pagination
  li {
  display: inline;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .paginationWrapper
  .pagination
  li
  a {
  color: #000;
  float: left;
  padding: 8px 16px;
  text-decoration: none;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .paginationWrapper
  .pagination
  li
  a:hover {
  color: #ca0c16;
}
.userInfoWrapper
  .userContent
  .favoriteContent
  .content
  .paginationWrapper
  .pagination
  li
  a.active {
  color: #ca0c16 !important;
}
.userInfoWrapper .userContent .followContent .title {
  position: relative;
  height: 90px;
  line-height: 90px;
  border-bottom: 1px solid #e0e0e0;
}
.userInfoWrapper .userContent .followContent .title h3 {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 20px;
  color: #3d3d3d;
  font-weight: 700;
}
.userInfoWrapper .userContent .followContent .title .followCount {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 14px;
  color: #4d4d4d;
}
.userInfoWrapper .userContent .followContent .content .followList .followItem {
  position: relative;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  height: 82px;
  line-height: 82px;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .userLink {
  color: #4d4d4d;
  display: flex;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .userLink
  .userImg {
  width: 50px;
  height: 50px;
  margin: 16px 16px 0 0;
  border-radius: 50%;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .userLink
  .userName {
  color: #4d4d4d;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .userLink
  .userName:hover {
  color: #ca0c16;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .cancel {
  position: absolute;
  right: 0;
  border: 1px solid #999;
  border-radius: 4px;
  font-size: 14px;
  color: #999;
  width: 90px;
  height: 32px;
  margin-top: 25px;
  background: #fff;
  text-align: center;
  line-height: 32px;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .followContent
  .content
  .followList
  .followItem
  .cancel:hover {
  color: #ca0c16;
  background: #fde3e4;
  border: 1px solid #ca0c16;
}
.userInfoWrapper .userContent .fanContent .title {
  position: relative;
  height: 90px;
  line-height: 90px;
  border-bottom: 1px solid #e0e0e0;
}
.userInfoWrapper .userContent .fanContent .title h3 {
  position: absolute;
  left: 0;
  top: 0;
  font-size: 20px;
  color: #3d3d3d;
  font-weight: 700;
}
.userInfoWrapper .userContent .fanContent .title .fanCount {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 14px;
  color: #4d4d4d;
}
.userInfoWrapper .userContent .fanContent .content .fanList .fanItem {
  position: relative;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  height: 82px;
  line-height: 82px;
}
.userInfoWrapper .userContent .fanContent .content .fanList .fanItem .userLink {
  color: #4d4d4d;
  display: flex;
}
.userInfoWrapper
  .userContent
  .fanContent
  .content
  .fanList
  .fanItem
  .userLink
  .userImg {
  width: 50px;
  height: 50px;
  margin: 16px 16px 0 0;
  border-radius: 50%;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .fanContent
  .content
  .fanList
  .fanItem
  .userLink
  .userName {
  color: #4d4d4d;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .fanContent
  .content
  .fanList
  .fanItem
  .userLink
  .userName:hover {
  color: #ca0c16;
}
.userInfoWrapper .userContent .fanContent .content .fanList .fanItem .cancel {
  position: absolute;
  right: 0;
  border: 1px solid #999;
  border-radius: 4px;
  font-size: 14px;
  color: #999;
  width: 90px;
  height: 32px;
  margin-top: 25px;
  background: #fff;
  text-align: center;
  line-height: 32px;
  cursor: pointer;
}
.userInfoWrapper
  .userContent
  .fanContent
  .content
  .fanList
  .fanItem
  .cancel:hover {
  color: #ca0c16;
  background: #fde3e4;
  border: 1px solid #ca0c16;
}
</style>
