<template>
  <div class="rightWrapper" id="rightBar">
    <swiper
      class="advertisement1"
      :options="swiperOption1"
      v-if="fromLink == 'homepage'"
    >
      <!-- slides -->
      <swiper-slide
        class="slide"
        v-for="(item, index) of swiperImgList1"
        :key="index"
      >
        <img class="swipe-img" :src="item.imgUrl" />
      </swiper-slide>
      <!-- Optional controls -->
      <div class="swiper-pagination" slot="pagination"></div>
    </swiper>
    <div class="officialBlog" v-if="fromLink == 'blog'">
      <a
        class="blogLink"
        href="https://blog.csdn.net/weixin_47043419?spm=1000.2115.3001.5343"
      >
        <img
          class="headImg"
          src="@/assets/img/topnav/blog/right/officialBlog/blogdevteam.jpg"
        />
        <h3 class="title">官方博客</h3>
        <div class="btn">点击进入</div>
      </a>
    </div>
    <div class="blogger" v-if="fromLink == 'blog'">
      <div class="bloggerTitle">
        <span>|</span>
        <h3>专家推荐</h3>
        <!-- <a>专家申请</a> -->
      </div>
      <ul class="bloggerList">
        <li
          v-for="(item, index) of bloggerList"
          :key="index"
          @click="goUserBlog($event, item.userName)"
          class="bloggerItem border"
          style="cursor: pointer;"
        >
          <div class="itemTop">
            <img :src="item.imgUrl" class="headImg" />
            <ul class="info">
              <li class="infoTop">
                <span class="name">{{ item.nickName }}</span>
                <!-- <span class="iconfont edit">&#xe649;</span> -->
                <span class="iconfont edit essayCount"
                  >{{ item.articleNum }}篇</span
                >
              </li>
              <li class="infoBottom">
                <!-- <span class="profession">{{ item.keywords }}</span> -->
                <el-tag v-for="key in item.keywords" size="mini">{{
                  key
                }}</el-tag>
                <!-- <span class="essayCount">{{ item.articleNum }}篇</span> -->
              </li>
            </ul>
          </div>
          <div class="itemBottom">{{ item.desc }}</div>
        </li>
      </ul>
    </div>
    <div class="blogMove">
      <img src="@/assets/img/topnav/blog/right/blogMove.png" />
    </div>
    <div class="todayRecommendWrapper">
      <div class="todayRecommendTitle">
        <span>|</span>
        <h3>今日推荐</h3>
      </div>
      <ul class="todayRecommendList">
        <li
          v-for="(item, index) of todayRecommendList"
          @click="recommendClick"
          :articleId="item.articleId"
          :key="index"
          class="listItemWrapper"
          style="cursor: pointer;"
        >
          <a :class="item.name">
            <img :src="item.imgUrl" />
            <p>{{ item.desc }}</p>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  name: "recommendRight",
  props: {
    fromLink: String,
    recommendRight: String,
    recommendUsers: Array
  },
  created() {
    get("/api/getSimilarUser")
      .then(response => {
        console.log(response.data.data);
        let users = response.data.data;
        let count = 1;
        users.forEach(element => {
          element.keywords = Object.keys(JSON.parse(element.keywords)).slice(
            0,
            8
          );
          element.imgUrl = require("@/assets/img/topnav/blog/right/blogger/headImg" +
            count +
            ".jpg");
          count++;
        });
        console.log("!!!!", users);
        this.bloggerList = users;
      })
      .catch(response => {
        console.log(response);
      });
  },
  data() {
    return {
      imgUrl: "@/assets/img/common/right/todayRecommendImg",
      bloggerList: [],
      a1ExHomeImgUrl: require("@/assets/img/common/right/a1ExHome/a1ExHome.jpg"),
      countList: [
        {
          left: { name: "总用户数", num: "180万" },
          right: { name: "总博文数", num: "56641" }
        },
        {
          left: { name: "上月博文数", num: "2305" },
          right: { name: "上月PV", num: "347万" }
        },
        {
          left: { name: "微信公众号订阅数", num: "36万" },
          right: { name: "", num: "" }
        }
      ],
      themeList: [
        {
          imgUrl: require("@/assets/img/common/right/blockchain/theme/themeImg1.png"),
          imgName: "沙龙",
          descTop: "香港站 | 区块链技术与金融应用",
          descBottom: "广州站 | 技术创新与生态构建"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/theme/themeImg2.png"),
          imgName: "链周刊",
          descTop: "第25期：为技术解开枷锁的那个人走了",
          descBottom: "第24期：Python告诉你：熊市将去，牛市要来"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/theme/themeImg3.png"),
          imgName: "人物志",
          descTop: "13岁创业，3块钱卖掉大把比特币，这是怎样的开挂人生",
          descBottom: "他是Intel视频业务老大，用谷歌视频还被要高价"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/theme/themeImg4.png"),
          imgName: "安全连载",
          descTop: "@程序员，如何淋漓尽致地敲出Solidity安全代码？",
          descBottom: "“危机四伏”的以太转账操作"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/theme/themeImg5.png"),
          imgName: "智变",
          descTop: "Web3.0来了！玩法变了",
          descBottom: "区块链搅局！一场2.0模式，正侵蚀能源战场"
        }
      ],
      ccCalendarList: [
        {
          month: 11,
          day: 30,
          status: "香港",
          desc: "区块链技术与金融应用发展论坛·香港站"
        },
        {
          month: 12,
          day: 22,
          status: "北京",
          desc: "CSDN Workshop零基础实战智能合约"
        },
        {
          month: 12,
          day: 26,
          status: "线上",
          desc: "直播 | Hyperledger Fabric多合约实战"
        }
      ],
      gitchatList: [
        {
          imgUrl: require("@/assets/img/common/right/blockchain/gitchat/person1.jpg"),
          descName: "区块链全景课",
          person: "丹华",
          descBottom: "数字货币分析师"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/gitchat/person2.jpg"),
          descName: "以太坊使用及代币开发实战",
          person: "朱智胜",
          descBottom: "创业公司CTO"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/gitchat/person3.jpg"),
          descName: "零基础学区块链和以太坊开发",
          person: "李宁",
          descBottom: "欧瑞科技创始人&CEO"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/gitchat/person4.jpg"),
          descName: "步步为营从智能合约到DApp",
          person: "李小雨",
          descBottom: "蛛点网络科技产品经理"
        },
        {
          imgUrl: require("@/assets/img/common/right/blockchain/gitchat/person5.jpg"),
          descName: "一起学：以太坊智能合约开发",
          person: "旷文杰",
          descBottom: "某区块链创业公司技术经理"
        }
      ],
      todayRecommendList: [],
      // todayRecommendActiveList: [
      //   { name: "quickApp", desc: "快应用大赛" },
      //   { name: "intel", desc: "英特尔开发人员专区" },
      //   { name: "huaweiCloud", desc: "华为云" },
      //   { name: "tencentCloud", desc: "腾讯云技术社区" },
      //   { name: "huaweiDeveloper", desc: "华为开发者专区" },
      //   { name: "puyuanCloud", desc: "普元云计算" },
      //   { name: "powerLinux", desc: "PowerLinux技术社区" }
      // ],
      // 投票背景图片
      voteBackground: {
        backgroundImage:
          "url(" + require("@/assets/img/common/right/voteImg.png") + ") ",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover"
      },
      activityCalendarList: [
        {
          name: "act1",
          day: "10",
          month: "11",
          desc: "华为云数据库限时有奖评测活动",
          status: "线上"
        },
        {
          name: "act2",
          day: "20",
          month: "12",
          desc: "HUAWEI Developer Day 成都沙龙",
          status: "成都"
        },
        {
          name: "act3",
          day: "21",
          month: "12",
          desc: "Qualcomm LTE 物联网应用开发者大赛",
          status: "线上"
        },
        {
          name: "act4",
          day: "22",
          month: "12",
          desc: "CSDN Blockchain Workshop：零基础实战智能合约开发",
          status: "北京"
        },
        {
          name: "act5",
          day: "26",
          month: "12",
          desc: "2018 OPPO开发者大会",
          status: "北京"
        }
      ],
      swiperOption1: {
        pagination: {
          el: ".swiper-pagination",
          type: "bullets"
        },
        autoplay: true,
        effect: "fade",
        loop: true
      },
      swiperImgList1: [
        {
          imgUrl: require("@/assets/img/common/right/recommendRightImgSwiper/recommendRightImg1.jpg")
        },
        {
          imgUrl: require("@/assets/img/common/right/recommendRightImgSwiper/recommendRightImg2.jpg")
        },
        {
          imgUrl: require("@/assets/img/common/right/recommendRightImgSwiper/recommendRightImg3.jpg")
        },
        {
          imgUrl: require("@/assets/img/common/right/recommendRightImgSwiper/recommendRightImg4.jpg")
        },
        {
          imgUrl: require("@/assets/img/common/right/recommendRightImgSwiper/recommendRightImg5.jpg")
        }
      ],
      swiperOption2: {
        autoplay: true,
        loop: true,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev"
        }
      },
      swiperImgList2: [
        {
          imgUrl: require("@/assets/img/common/right/magazineSwiper/magazineImg1.png"),
          title: "携程技术年度合集（上册）",
          content:
            "这本小书的内容来自携程技术中心微信公众号在 2017 年发布的文章。包含了架构、大数据、前端、安全、运维、云计算、数据库等领域，也包含了 2017 年携程技术沙龙上的干货内容。"
        },
        {
          imgUrl: require("@/assets/img/common/right/magazineSwiper/magazineImg2.png"),
          title: "深入浅出 Spring Boot 2.x",
          content:
            "本书内容紧扣互联网企业的实际要求，从全注解下 Spring 知识讲到 Spring Boot 的企业级开发，对于 Java 开发人员，尤其是初学 Spring Boot 的人员和需要从传统 Spring 转向 Spring Boot 开发的技术人员，"
        },
        {
          imgUrl: require("@/assets/img/common/right/magazineSwiper/magazineImg3.png"),
          title: "Python 爬虫开发与项目实战",
          content:
            "本书从基本的爬虫原理开始讲解，通过介绍 Pthyon 编程语言和 Web 前端基础知识引领读者入门，之后介绍动态爬虫原理以及 Scrapy 爬虫框架，最后介绍大规模数据下分布式爬虫的设计以及 PySpider "
        },
        {
          imgUrl: require("@/assets/img/common/right/magazineSwiper/magazineImg4.png"),
          title: "深度学习入门：基于 Python 的理论与实现",
          content:
            "本书是深度学习真正意义上的入门书，深入浅出地剖析了深度学习的原理和相关技术。书中使用Python3，尽量不依赖外部库或工具，从基本的数学知识出发，带领读者从零创建一个经典的深度学"
        }
      ]
    };
  },
  beforeCreate() {
    console.log("looking");
    get("/article/getList")
      .then(response => {
        console.log("!!!!", response);
        response.data.data.forEach((item, index) => {
          this.todayRecommendList.push({
            name: "listItem",
            desc:
              item.articleTitle.length <= 25
                ? item.articleTitle
                : item.articleTitle.substr(0, 25) + "...",
            imgUrl: require("@/assets/img/common/right/todayRecommendImg" +
              ((index % 16) + 1).toString() +
              ".jpg"),
            articleId: item.articleId
          });
        });
      })
      .catch(response => {
        console.log(response);
      });
  },
  methods: {
    goUserBlog(event, userName) {
      // get("/api/getUserBlog", { userName })
      //   .then(response => {
      //     console.log("!!!!", response);
      //   })
      //   .catch(response => {
      //     console.log(response);
      //   });
      console.log(userName);
      this.$router.push({ path: "/userBlog", query: { userName1: userName } });
    },
    recommendClick(event) {
      const liElement = event.target.closest("li");
      const articleId = liElement.getAttribute("articleId");
      this.$router.push({ path: "/article", query: { articleId: articleId } });
    }
  }
};
</script>

<style lang="stylus" scoped>
@import '~@/assets/styles/mixins.styl'
</style>
<style>
.rightWrapper {
  width: 300px;
  height: 3300px;
  z-index: 2;
  box-sizing: border-box;
}
.rightWrapper .advertisement1 {
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  width: 300px;
  height: 206px;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .advertisement1 .slide {
  width: 100%;
  height: 200px;
  position: relative;
  left: 0;
  top: 0;
  display: flex;
}
.rightWrapper .advertisement1 .slide .swipe-img {
  width: 100%;
  height: 100%;
}
.rightWrapper .advertisement1 .swiper-pagination {
  height: 20px;
  position: absolute;
  left: 0;
  bottom: -3px;
  -webkit-transition: background-color 0.5s /* Safari */;
}
.rightWrapper .advertisement1 .swiper-pagination >>> .swiper-pagination-bullet {
  width: 59px !important;
  height: 3px !important;
  border-radius: 0;
  margin: 0 1px;
  background-color: #aaa;
  opacity: 1;
  width: 6px;
  height: 6px;
}
.rightWrapper
  .advertisement1
  .swiper-pagination
  >>> .swiper-pagination-bullet-active {
  width: 60px;
  height: 3px;
  border-radius: 0;
  background-color: #c92027;
  transition: background-color 0.5s;
}
.rightWrapper .officialBlog {
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  background: #fff;
  padding: 16px 16px;
  margin-bottom: 8px;
  margin-top: 0;
}
.rightWrapper .officialBlog .blogLink {
  display: flex;
  align-items: center;
}
.rightWrapper .officialBlog .blogLink .headImg {
  margin-right: 10px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.rightWrapper .officialBlog .blogLink .title {
  font-size: 18px;
  color: #3d3d3d;
  font-weight: normal;
}
.rightWrapper .officialBlog .blogLink .btn {
  margin-left: auto;
  padding: 0 8px;
  line-height: 26px;
  font-size: 14px;
  color: #ca0c16;
  border: 1px solid #ca0c16;
  border-radius: 4px;
  height: 28px;
  -webkit-transition: all 0.3s ease-in-out;
  transition: all 0.3s ease-in-out;
  text-decoration: none;
  font-weight: bold;
}
.rightWrapper .officialBlog .blogLink .btn:hover {
  background-color: #ca0c16;
  color: #fff;
}
.rightWrapper .blogger {
  padding: 16px;
  background-color: #fff;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .blogger .bloggerTitle {
  display: flex;
  color: #4f4f4f;
  height: 28px;
  line-height: 28px;
  margin-bottom: 7px;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .blogger .bloggerTitle span {
  font-weight: bold;
  color: #ca0c16;
  margin-right: 5px;
}
.rightWrapper .blogger .bloggerTitle h3 {
  font-weight: normal;
  font-size: 16px;
  color: #2c3033;
}
.rightWrapper .blogger .bloggerTitle a {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 12px;
  color: #999;
}
.rightWrapper .blogger .bloggerList .bloggerItem {
  padding: 8px;
  border-radius: 3px;
  margin-bottom: 8px;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop {
  display: flex;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .headImg {
  width: 50px;
  height: 50px;
  border: 1px solid #f3f3f3;
  border-radius: 50%;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .info {
  width: 196px;
  padding: 2px;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .info .infoTop {
  margin-bottom: 5px;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .info .infoTop .name {
  font-size: 14px;
  color: #4f4f4f;
  font-weight: bold;
  width: 170px;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .info .infoTop .edit {
  color: #d1c080;
  font-weight: bold;
  position: absolute;
  right: 0;
  top: 0;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemTop .info .infoBottom {
  font-size: 12px;
  color: #707070;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper
  .blogger
  .bloggerList
  .bloggerItem
  .itemTop
  .info
  .infoBottom
  .profession {
  max-width: 150px;
  padding-left: 5px;
}
.rightWrapper
  .blogger
  .bloggerList
  .bloggerItem
  .itemTop
  .info
  .infoBottom
  .essayCount {
  position: absolute;
  right: 0;
  top: 0;
}
.rightWrapper .blogger .bloggerList .bloggerItem .itemBottom {
  width: 100%;
  margin-top: 8px;
  font-size: 12px;
  color: #707070;
  line-height: 16px;
}
.rightWrapper .blogMove {
  background-color: #fff;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .blogMove img {
  width: 300px;
  height: 80px;
}
.rightWrapper .advertisement1ExHome {
  height: 250px;
  position: relative;
  left: 0;
  top: 0;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .advertisement1ExHome .advLink {
  display: block;
}
.rightWrapper .advertisement1ExHome .advLink img {
  width: 300px;
  height: 250px;
}
.rightWrapper .advertisement1ExHome .advLink .advertisementIcon {
  width: 28px;
  height: 16px;
  line-height: 16px;
  position: absolute;
  bottom: 5px;
  left: 5px;
  border: 1px solid #ccc;
  border-radius: 3px;
  color: #ccc;
  font-size: 10px;
  text-align: center;
}
.rightWrapper .cloudchainCount {
  background: #fff;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  margin-bottom: 8px;
  padding: 14px 16px;
  color: #4d4d4d;
}
.rightWrapper .cloudchainCount .countTitle {
  padding-bottom: 8px;
  font-size: 14px;
  font-weight: 400;
}
.rightWrapper .cloudchainCount .countList {
  font-size: 14px;
}
.rightWrapper .cloudchainCount .countList .countItem {
  height: 40px;
  line-height: 40px;
  text-align: left;
  position: relative;
  left: 0;
  top: 0;
  text-align: left;
  border-bottom: 1px dotted #ccc;
}
.rightWrapper .cloudchainCount .countList .countItem .itemLeft {
  position: absolute;
  left: 0;
  top: 0;
}
.rightWrapper .cloudchainCount .countList .countItem .itemLeft span {
  font-size: 12px;
  color: #e3635d;
  padding-left: 12px;
}
.rightWrapper .cloudchainCount .countList .countItem .itemRight {
  width: 110px;
  position: absolute;
  right: 0;
  top: 0;
}
.rightWrapper .cloudchainCount .countList .countItem .itemRight span {
  font-size: 12px;
  color: #e3635d;
  padding-left: 12px;
  position: absolute;
  right: 0;
  top: 0;
}
.rightWrapper .cloudchainCount .countList .wechatWrapper {
  padding-top: 10px;
}
.rightWrapper .cloudchainCount .countList .wechatWrapper .wechat {
  font-size: 14px;
  color: #333;
  cursor: pointer;
}
.rightWrapper .cloudchainCount .countList .wechatWrapper .wechat:hover {
  color: #3db817;
}
.rightWrapper .cloudchainTheme {
  background: #fff;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  margin-bottom: 8px;
  padding: 14px 16px;
  font-size: 14px;
}
.rightWrapper .cloudchainTheme .ThemeTitle {
  font-size: 14px;
  color: #5c5c5c;
  font-weight: normal;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .cloudchainTheme .ThemeTitle .more {
  font-size: 12px;
  color: #79a5e5;
  font-weight: 300;
  position: absolute;
  right: 0;
}
.rightWrapper .cloudchainTheme .ThemeContent {
  font-size: 12px;
  margin-top: 8px;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem {
  display: flex;
  margin-top: 8px;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeLeft {
  width: 64px;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeLeft .ThemeImg {
  width: 64px;
  height: 40px;
}
.rightWrapper
  .cloudchainTheme
  .ThemeContent
  .ThemeItem
  .ThemeLeft
  .ThemeImgName {
  width: 100%;
  font-size: 14px;
  text-align: center;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeDesc {
  width: 200px;
  padding-left: 10px;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeDesc .desc {
  display: flex;
}
.rightWrapper
  .cloudchainTheme
  .ThemeContent
  .ThemeItem
  .ThemeDesc
  .desc
  .circle {
  height: 18px;
  line-height: 18px;
  color: #ccc;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeDesc .desc p {
  line-height: 18px;
  color: #3d3d3d;
}
.rightWrapper .cloudchainTheme .ThemeContent .ThemeItem .ThemeDesc .DescBottom {
  margin-top: 4px;
}
.rightWrapper .cloudchainCalendar {
  background: #fff;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  margin-bottom: 8px;
  padding: 14px 16px;
  font-size: 14px;
}
.rightWrapper .cloudchainCalendar .calendarTitle {
  font-size: 14px;
  color: #5c5c5c;
  font-weight: normal;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .cloudchainCalendar .calendarTitle .more {
  font-size: 12px;
  color: #79a5e5;
  font-weight: 300;
  position: absolute;
  right: 0;
}
.rightWrapper .cloudchainCalendar .calendarContent {
  font-size: 14px;
  margin-top: 8px;
}
.rightWrapper .cloudchainCalendar .calendarContent .calendarItem {
  margin-top: 12px;
}
.rightWrapper .cloudchainCalendar .calendarContent .calendarItem .calendarTop {
  display: flex;
  font-size: 12px;
}
.rightWrapper
  .cloudchainCalendar
  .calendarContent
  .calendarItem
  .calendarTop
  .date {
  background: #e8f3fd;
  border-radius: 2px;
  padding: 2px 4px;
  margin-right: 8px;
}
.rightWrapper
  .cloudchainCalendar
  .calendarContent
  .calendarItem
  .calendarTop
  .date
  .month {
  color: #3399ea;
}
.rightWrapper
  .cloudchainCalendar
  .calendarContent
  .calendarItem
  .calendarTop
  .status {
  color: #999;
  font-weight: 300;
  height: 20px;
  line-height: 20px;
}
.rightWrapper
  .cloudchainCalendar
  .calendarContent
  .calendarItem
  .calendarBottom {
  margin-top: 4px;
}
.rightWrapper .cloudchainGitchat {
  background: #fff;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.05);
  margin-bottom: 8px;
  padding: 14px 16px;
  font-size: 14px;
}
.rightWrapper .cloudchainGitchat .gitchatTitle {
  font-size: 14px;
  color: #5c5c5c;
  font-weight: normal;
  position: relative;
  left: 0;
  top: 0;
}
.rightWrapper .cloudchainGitchat .gitchatTitle .more {
  font-size: 12px;
  color: #79a5e5;
  font-weight: 300;
  position: absolute;
  right: 0;
}
.rightWrapper .cloudchainGitchat .gitchatContent {
  font-size: 12px;
  margin-top: 8px;
}
.rightWrapper .cloudchainGitchat .gitchatContent .gitchatItem {
  display: flex;
  margin-top: 10px;
}
.rightWrapper .cloudchainGitchat .gitchatContent .gitchatItem .gitchatLeft {
  width: 64px;
}
.rightWrapper
  .cloudchainGitchat
  .gitchatContent
  .gitchatItem
  .gitchatLeft
  .gitchatImg {
  width: 50px;
  height: 64px;
}
.rightWrapper .cloudchainGitchat .gitchatContent .gitchatItem .gitchatDesc {
  width: 200px;
  padding-left: 10px;
}
.rightWrapper
  .cloudchainGitchat
  .gitchatContent
  .gitchatItem
  .gitchatDesc
  .desc {
  font-size: 14px;
  color: #3d3d3d;
  margin-bottom: 4px;
  line-height: 20px;
}
.rightWrapper
  .cloudchainGitchat
  .gitchatContent
  .gitchatItem
  .gitchatDesc
  .DescBottom {
  display: flex;
  font-size: 12px;
}
.rightWrapper
  .cloudchainGitchat
  .gitchatContent
  .gitchatItem
  .gitchatDesc
  .DescBottom
  p {
  color: #999;
  font-weight: 300;
  padding-left: 6px;
}
.rightWrapper .todayRecommendWrapper {
  padding: 16px;
  background-color: #fff;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .todayRecommendWrapper .todayRecommendTitle {
  display: flex;
  color: #4f4f4f;
  height: 28px;
  line-height: 28px;
  margin-bottom: 7px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendTitle span {
  font-weight: bold;
  color: #ca0c16;
  margin-right: 5px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendTitle h3 {
  font-weight: normal;
  font-size: 16px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendList .listItemWrapper {
  margin-bottom: 16px;
  height: 48px;
}
.rightWrapper
  .todayRecommendWrapper
  .todayRecommendList
  .listItemWrapper
  .listItem {
  display: flex;
  height: 100%;
}
.rightWrapper
  .todayRecommendWrapper
  .todayRecommendList
  .listItemWrapper
  .listItem:hover {
  color: #ca0c16;
}
.rightWrapper
  .todayRecommendWrapper
  .todayRecommendList
  .listItemWrapper
  .listItem
  img {
  display: block;
  width: 64px;
  height: 48px;
  border-radius: 3px;
  vertical-align: top;
  margin-right: 10px;
}
.rightWrapper
  .todayRecommendWrapper
  .todayRecommendList
  .listItemWrapper
  .listItem
  p {
  font-size: 14px;
  font-weight: bold;
  line-height: 22px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendActive {
  height: 66px;
  padding-top: 12px;
  font-size: 12px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendActive a {
  display: block;
  padding: 4px 0;
  float: left;
  margin-right: 12px;
  font-size: 12px;
  color: #707070;
  line-height: 14px;
}
.rightWrapper .todayRecommendWrapper .todayRecommendActive a:hover {
  color: #ca0c16;
}
.rightWrapper .voteWrapper {
  background: #fff;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .voteWrapper .voteImg a {
  display: block;
  width: 100%;
  height: 110px;
  background-color: rgba(0, 0, 0, 0.2);
}
.rightWrapper .voteWrapper .voteImg a img {
  display: block;
  margin: 0 auto 13px;
  position: relative;
  top: 23px;
}
.rightWrapper .voteWrapper .voteImg a h3 {
  margin: 0 10px;
  font-size: 14px;
  font-weight: normal;
  text-align: center;
  color: #fff;
  position: relative;
  top: 23px;
}
.rightWrapper .voteWrapper .voteNum {
  display: flex;
  padding-top: 5px;
  padding-bottom: 10px;
}
.rightWrapper .voteWrapper .voteNum .side {
  flex: 1;
  text-align: center;
  color: #d6241e;
}
.rightWrapper .voteWrapper .voteNum .side dt {
  font-size: 14px;
}
.rightWrapper .voteWrapper .voteNum .side dd {
  font-size: 20px;
  font-weight: bold;
}
.rightWrapper .voteWrapper .voteNum .voteButton {
  width: 30%;
  line-height: 28px;
  font-size: 14px;
}
.rightWrapper .voteWrapper .voteNum .voteButton a {
  display: block;
  text-align: center;
  color: #d6241e;
  border: 1px solid #d6241e;
  border-radius: 3px;
  background: transparent;
}
.rightWrapper .voteWrapper .voteEssay {
  margin: 16px;
}
.rightWrapper .voteWrapper .voteEssay li {
  padding: 10px 0;
  font-size: 14px;
  color: #757a7e;
  line-height: 22px;
}
.rightWrapper .voteWrapper .voteEssay li:first-child {
  border-bottom: 1.4px dashed #eaeaea;
}
.rightWrapper .voteWrapper .voteEssay li .rightIcon {
  font-size: 8px;
  color: #666;
  display: block;
  float: left;
}
.rightWrapper .voteWrapper .voteEssay li a {
  display: block;
  margin-left: 12px;
}
.rightWrapper .voteWrapper .voteEssay li a:hover {
  color: #ca0c16;
}
.rightWrapper .magazineWrapper {
  background: #fff;
  padding: 16px;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .magazineWrapper h3 {
  margin-bottom: 14px;
  font-size: 14px;
  font-weight: normal;
  display: flex;
}
.rightWrapper .magazineWrapper h3 .magazineTitle {
  color: #707070;
  width: 100px;
}
.rightWrapper .magazineWrapper h3 .magazineOpera {
  padding-left: 50px;
  flex: 2;
  text-align: right;
  display: flex;
}
.rightWrapper .magazineWrapper h3 .magazineOpera .operaText {
  color: #349edf;
  padding-right: 10px;
}
.rightWrapper .magazineWrapper h3 .magazineOpera .swiper-button {
  display: block !important;
  background-image: none;
  position: relative;
  top: 0;
  left: 0;
  margin: 0;
  height: 19px;
  width: 19px;
  color: #ccc;
  margin-right: 5px;
}
.rightWrapper .magazineWrapper h3 .magazineOpera .swiper-button:hover {
  color: #349edf;
}
.rightWrapper .magazineWrapper .magazineSwiper {
  height: 124px;
  width: 100%;
}
.rightWrapper .magazineWrapper .magazineSwiper .slide {
  width: 100%;
  height: 100%;
  display: flex;
}
.rightWrapper .magazineWrapper .magazineSwiper .slide .swipe-img {
  display: block;
  width: 92px;
  height: 124px;
  border-radius: 4px;
  margin-right: 14px;
}
.rightWrapper .magazineWrapper .magazineSwiper .slide .swipe-text {
  width: 162px;
  height: 124px;
}
.rightWrapper .magazineWrapper .magazineSwiper .slide .swipe-text h4 {
  font-size: 12px;
  color: #4f4f4f;
}
.rightWrapper .magazineWrapper .magazineSwiper .slide .swipe-text p {
  max-height: 72px;
  overflow: hidden;
  font-size: 12px;
  color: #707070;
  line-height: 18px;
}
.rightWrapper .advertisement2 {
  margin-bottom: 8px;
  height: 250px;
  position: relative;
  left: 0;
  top: 0;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .advertisement2 img {
  width: 300px;
  height: 250px;
}
.rightWrapper .advertisement2 .advertisementIcon {
  width: 28px;
  height: 16px;
  line-height: 16px;
  position: absolute;
  bottom: 5px;
  left: 5px;
  border: 1px solid #ccc;
  border-radius: 3px;
  color: #ccc;
  font-size: 10px;
  text-align: center;
}
.rightWrapper .activityCalendar {
  margin-bottom: 8px;
  padding: 16px;
  background-color: #fff;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .activityCalendar .activityCalendarTitle {
  display: flex;
  color: #4f4f4f;
  height: 28px;
  line-height: 28px;
  margin-bottom: 7px;
}
.rightWrapper .activityCalendar .activityCalendarTitle span {
  font-weight: bold;
  color: #ca0c16;
  margin-right: 5px;
}
.rightWrapper .activityCalendar .activityCalendarTitle h3 {
  font-weight: normal;
  font-size: 16px;
}
.rightWrapper .activityCalendar .activityCalendarList li {
  display: flex;
  padding: 8px 0;
  border-bottom: 1.4px dashed #eaeaea;
}
.rightWrapper .activityCalendar .activityCalendarList li .activityDate {
  width: 30px;
  margin-right: 8px;
}
.rightWrapper .activityCalendar .activityCalendarList li .activityDate .day {
  font-weight: bold;
}
.rightWrapper .activityCalendar .activityCalendarList li .activityDate .month {
  font-size: 12px;
  color: #999;
}
.rightWrapper .activityCalendar .activityCalendarList li .activityDesc .desc {
  font-size: 14px;
  color: #4f4f4f;
  display: block;
}
.rightWrapper .activityCalendar .activityCalendarList li .activityDesc .status {
  font-size: 12px;
  color: #999;
}
.rightWrapper .advertisement3 {
  margin-bottom: 8px;
  height: 250px;
  position: relative;
  left: 0;
  top: 0;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .advertisement3 img {
  width: 300px;
  height: 250px;
}
.rightWrapper .advertisement3 .advertisementIcon {
  width: 28px;
  height: 16px;
  line-height: 16px;
  position: absolute;
  bottom: 5px;
  left: 5px;
  border: 1px solid #ccc;
  border-radius: 3px;
  color: #ccc;
  font-size: 10px;
  text-align: center;
}
.rightWrapper .contactInfo {
  margin-bottom: 8px;
  padding: 16px;
  background-color: #fff;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
}
.rightWrapper .contactInfo .contactInfoTitle {
  display: flex;
  color: #4f4f4f;
  height: 28px;
  line-height: 28px;
  margin-bottom: 7px;
}
.rightWrapper .contactInfo .contactInfoTitle span {
  font-weight: bold;
  color: #ca0c16;
  margin-right: 5px;
}
.rightWrapper .contactInfo .contactInfoTitle h3 {
  font-weight: normal;
  font-size: 16px;
}
.rightWrapper .contactInfo .customServiceCode {
  display: flex;
  margin: 0 20px;
  padding-bottom: 6px;
  position: relative;
  top: 0;
  left: 0;
}
.rightWrapper .contactInfo .customServiceCode .code {
  text-align: center;
}
.rightWrapper .contactInfo .customServiceCode .code img {
  display: block;
  width: 84px;
  height: 84px;
  border: 1px solid #ddd;
  margin-bottom: 4px;
  padding: 6px;
}
.rightWrapper .contactInfo .customServiceCode .qq {
  position: absolute;
  right: 0;
  top: 0;
}
.rightWrapper .contactInfo .customServiceInfo {
  padding: 6px 0;
}
.rightWrapper .contactInfo .customServiceInfo .service {
  display: flex;
  font-size: 14px;
  color: #5c5c5c;
  height: 22px;
  line-height: 22px;
}
.rightWrapper .contactInfo .customServiceInfo .service div:first-child {
  width: 126px;
}
.rightWrapper .contactInfo .customServiceInfo p {
  font-size: 14px;
  color: #5c5c5c;
  height: 22px;
  line-height: 22px;
  text-align: center;
}
.rightWrapper .contactInfo .copyrightInfo {
  padding: 4px 0 6px 0;
}
.rightWrapper .contactInfo .copyrightInfo .copyrightNav {
  display: flex;
  text-align: center;
}
.rightWrapper .contactInfo .copyrightInfo .copyrightNav a {
  color: #3d3d3d;
  font-size: 14px;
  font-weight: bold;
  text-align: center;
  margin: 0 7px;
}
.rightWrapper .contactInfo .copyrightInfo p {
  color: #999;
  font-size: 14px;
  line-height: 21px;
}
.rightWrapper .contactInfo .reportInfo {
  color: #5c5c5c;
  font-size: 14px;
  line-height: 21px;
  padding: 5px 0 2px 0;
}
</style>
