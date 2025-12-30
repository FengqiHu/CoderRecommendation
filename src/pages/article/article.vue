<template>
  <div>
    <div
      class="mainbox"
      style="background-image: url(http://localhost:8080/static/cover2.jpg);"
    >
      <Header></Header>
      <Title :isCollected="isCollected"></Title>
      <div class="main"><div v-html="content" class="content"></div></div>
      <Footer
        :articleInfomation="articleInfomation"
        :keywords="articleInfomation.keywords"
        :isLiked="isLiked"
        :isCollected="isCollected"
      ></Footer>
    </div>
  </div>
</template>
<script>
import { get, post } from "@/utils/request";
import Header from "@/pages/common/header";
import Title from "@/pages/common/title";
import Footer from "@/pages/common/footer";
export default {
  name: "article",
  data() {
    return {
      content: "",
      articleInfomation: {},
      isLiked: false,
      isCollected: false
    };
  },
  components: {
    Header,
    Title,
    Footer
  },
  computed: {
    articleContent() {
      const articleId = this.$route.query.articleId;
      return get("/article/getContent", { articleId });
    },
    articleInfo() {
      const articleId = this.$route.query.articleId;
      return get("/article/getArticleInfo", { articleId });
    },
    likeInfo() {
      const articleId = this.$route.query.articleId;
      return get("/api/checkLikeAndCollection", { articleId });
    }
  },

  created() {
    this.articleContent
      .then(response => {
        let str = response.data.data[0].content;
        let regex = /src="([^"]+)"/g; // 匹配src属性中的链接
        let result = str.replace(
          regex,
          'src="http://localhost:3333/article/getCSDNImg/?url=$1"'
        );
        this.content = result + "<br/><br/><br/>";
      })
      .catch(response => {
        console.log(response);
      });
    this.articleInfo
      .then(response => {
        this.articleInfomation = response.data[0];
        this.keywords = response.data[0].keywords.split(" ");
      })
      .catch(response => {
        console.log(response);
      });
    this.likeInfo
      .then(response => {
        console.log(response);
        if (response.data.type.includes("like")) {
          this.isLiked = true;
        }
        if (response.data.type.includes("collection")) {
          this.isCollected = true;
        }
      })
      .catch(response => {
        console.log(response);
      });
  },

  methods: {}
};
</script>
<style scoped>
.mehe {
  z-index: -1 !important;
}
.content {
  margin: 20px;
}
img {
  margin: 1.5rem 0;
  max-width: 100%;
}
.main {
  background-color: #fff;
  width: 70%;
  margin: auto;
}
blockquote {
  display: block;
  padding: 16px;
  margin: 0 0 24px;
  border-left: 8px solid #dddfe4;
  background: #eef0f4;
  overflow: auto;
  word-break: break-word !important;
}
pre {
  overflow: auto;
  background-color: #282c34;
  color: white;
}
#content_views.markdown_views > .toc ul {
  margin: 0;
  padding: 0;
  padding-left: 48px;
}
.markdown_views a {
  color: #4ea1db;
  text-decoration: none;
}
ul > li {
  margin-top: 0.7rem;
}
p {
  color: #4d4d4d;
  line-height: 1.8rem;
}

.prism-atom-one-dark .prism .token.constant,
.prism-atom-one-dark .prism .token.deleted,
.prism-atom-one-dark .prism .token.number,
.prism-atom-one-dark .prism .token.property,
.prism-atom-one-dark .prism .token.regex,
.prism-atom-one-dark .prism .token.symbol {
  color: #98c379;
}
.prism-atom-one-dark .prism .token.keyword {
  color: #c678dd;
}
.prism-atom-one-dark .prism .token.function {
  color: #61aeee;
}
.prism .token.comment {
  color: #5c6370;
}
.markdown_views.prism-atom-one-dark pre code {
  background-color: #282c34;
  color: #abb2bf;
}
.markdown_views code {
  color: #c7254e;
  background-color: #f9f2f4;
  border-radius: 2px;
}
.markdown_views table {
  border: 1px solid black;
  border-collapse: collapse;
  display: table;
  width: 100%;
  text-align: center;
  margin: 24px 0;
}
table > * tr td {
  border: 1px solid black;
}
.markdown_views p {
  font-size: 16px;
  color: #4d4d4d;
  font-weight: 400;
  line-height: 26px;
  margin: 0 0 16px;
  overflow: hidden;
  overflow-x: auto;
}
.katex .fontsize-ensurer.reset-size6.size3,
.katex .sizing.reset-size6.size3 {
  font-size: 0.7em;
}
.katex .vlist > span > span {
  display: inline-block;
}
.htmledit_views pre code,
.htmledit_views pre code div,
.htmledit_views pre code span {
  font-size: 14px;
}
</style>
