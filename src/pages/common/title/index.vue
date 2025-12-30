<template>
  <div class="headerWrapper">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span class="title">{{ articleInfomation.articleTitle }}</span>
      </div>
      <span>文章标签：</span
      ><el-tag v-for="key in keywords" style="margin-left: 10px;">{{
        key
      }}</el-tag>
      <div class="info">
        <i class="el-icon-view">{{ articleInfomation.viewCount }}</i>
        <i :class="[isCollected ? 'el-icon-star-on' : 'el-icon-star-off']"
          >收藏{{ articleInfomation.collect }}</i
        >
      </div>
    </el-card>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  props: ["isCollected"],
  name: "Title",
  data() {
    return {
      articleInfomation: {},
      keywords: []
    };
  },
  computed: {
    articleInfo() {
      const articleId = this.$route.query.articleId;
      return get("/article/getArticleInfo", { articleId });
    }
  },
  created() {
    this.articleInfo
      .then(response => {
        // this.contentList = response.data;
        console.log(response);
        this.articleInfomation = response.data[0];
        this.keywords = response.data[0].keywords.split(" ");
      })
      .catch(response => {
        console.log(response);
      });
  },

  methods: {}
};
</script>

<style>
.headerWrapper {
  margin: auto;
  background-color: pink;
  width: 70%;
}

.title {
  font-size: 2rem;
  font-weight: bold;
}
.info {
  float: right;
}
</style>
