<template>
  <div v-loading="isLoading">
    <div
      v-for="item in contentList"
      :articleId="item.articleId"
      :key="item.articleId"
      :data-articleId="item.articleId"
      style="cursor: pointer;"
      @click="goContent(item.articleId)"
    >
      <el-card class="box-card">
        <h3>{{ item.articleTitle }}</h3>
        <div style="marginTop:10px">
          <el-avatar
            style="width:1rem;height:1rem;lineHeight:1rem;"
            size="small"
            src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"
          ></el-avatar>

          <span style="fontSize:1rem">{{ item.userName }}</span>
          <el-tag type="success" v-show="item.keywords ? true : false">{{
            item.keywords
          }}</el-tag>
          <span style="float:right;marginRight:5px"
            ><i class="el-icon-star-off"></i>{{ item.likeCount }}</span
          >
          <span style="float:right;marginRight:5px"
            ><i class="el-icon-view"></i>{{ item.viewCount }}</span
          >
          <span style="float:right;marginRight:5px"
            ><i class="el-icon-chat-line-round"></i
            >{{ item.commentCount }}</span
          >
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  props: ["recommendUsers", "type", "contentList"],

  name: "contentList",
  data() {
    return {
      isLoading: true
    };
  },
  beforeCreate() {},
  created() {
    if (!this.type) {
      get("/article/recommendArticle")
        .then(response => {
          this.contentList = response.data.data;
          console.log(response);
          this.recommendUsers = response.data.recommendUsers;
          console.log(this.recommendUsers);
          this.isLoading = false;
        })
        .catch(response => {
          console.log(response);
        });
    } else {
      get("/search/search", { search: this.type })
        .then(response => {
          this.contentList = response.data.data;
          console.log(response);
          this.isLoading = false;
        })
        .catch(response => {
          console.log(response);
        });
    }
  },
  methods: {
    goContent(articleId) {
      this.$router.push({ path: "/article", query: { articleId: articleId } });
      // console.log(articleId);
    },
    fixContentItem(param) {
      let res = [];
      this.contentList.forEach(element => {
        if (element.type === param) {
          res.push(element);
        }
      });
      return res;
    },
    deleteEssayItem(index) {
      this.contentList.splice(index, 1);
    }
  }
};
</script>
