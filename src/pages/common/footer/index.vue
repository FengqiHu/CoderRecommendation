<template>
  <div class="footer">
    <div class="operation">
      <el-tooltip content="点赞">
        <span
          class="icon-heart pointer"
          @click="like(this)"
          :style="{ color: isLiked ? 'red' : 'black' }"
          >点赞 {{ articleInfomation.likeCount }}</span
        >
      </el-tooltip>
      <el-tooltip content="收藏" style="margin-left: 1rem;">
        <span
          class="icon-star pointer"
          :style="{ color: isCollected ? 'red' : 'black' }"
          @click="collect(this)"
          >收藏{{ articleInfomation.collect }}</span
        >
      </el-tooltip>
    </div>
  </div>
</template>

<script>
import { get, post } from "@/utils/request";
export default {
  name: "Footer",
  props: ["articleInfomation", "isLiked", "isCollected"],
  data() {
    return {};
  },
  methods: {
    //修改喜欢和收藏数据表
    updateLikeAndCollection(type, isRemove) {
      post("/api/updateLikeAndCollection", {
        articleId: this.articleInfomation.articleId,
        type: type,
        isRemove: isRemove
      })
        .then(res => {
          console.log(res);
        })
        .catch();
    },
    showmsg(type, data) {
      this.$message({
        message: data,
        type: type,
        center: true
      });
    },
    keywordsEdit(route) {
      post(route, {
        articleKeywords: this.articleInfomation.keywords
      })
        .then(res => {
          console.log(res);
          if (res.data.code === 200) {
            this.showmsg("success", res.data.message);
          } else {
            this.showmsg("error", res.data.message);
          }
        })
        .catch();
    },
    like() {
      this.isLiked = !this.isLiked;
      if (this.isLiked) {
        this.articleInfomation.likeCount = this.articleInfomation.likeCount + 1;
      } else {
        this.articleInfomation.likeCount = this.articleInfomation.likeCount - 1;
      }
      this.updateLikeAndCollection("like", !this.isLiked);
      this.$el.style.setProperty(
        "--icon-heart-color",
        this.isLiked ? "red" : "black"
      );
      //收藏和喜欢不会同时修改个人信息
      if (!this.isCollected && this.isLiked) {
        this.keywordsEdit("/api/keywordPlus");
      } else if (!this.isCollected && !this.isLiked) {
        this.keywordsEdit("/api/keywordSubtract");
      }
    },
    collect() {
      this.isCollected = !this.isCollected;
      if (this.isCollected) {
        this.articleInfomation.collect = this.articleInfomation.collect + 1;
      } else {
        this.articleInfomation.collect = this.articleInfomation.collect - 1;
      }
      this.updateLikeAndCollection("collection", !this.isCollected);
      this.$el.style.setProperty(
        "--icon-star-color",
        this.isCollected ? "red" : "black"
      );
      //收藏和喜欢不会同时修改个人信息
      if (this.isCollected && !this.isLiked) {
        this.keywordsEdit("/api/keywordPlus");
      } else if (!this.isCollected && !this.isLiked) {
        this.keywordsEdit("/api/keywordSubtract");
      }
    }
  }
};
</script>

<style>
.icon-star:before {
  content: "\e9d9";
  margin-right: 0.5em;
}
.pointer {
  cursor: pointer;
}
@font-face {
  font-family: "icomoon";
  src: url("fonts/icomoon.eot?b2bgbk");
  src: url("fonts/icomoon.eot?b2bgbk#iefix") format("embedded-opentype"),
    url("fonts/icomoon.ttf?b2bgbk") format("truetype"),
    url("fonts/icomoon.woff?b2bgbk") format("woff"),
    url("fonts/icomoon.svg?b2bgbk#icomoon") format("svg");
  font-weight: normal;
  font-style: normal;
  font-display: block;
}
.icon-heart:before {
  content: "\e9da";
  margin-right: 0.5em;
}

[class^="icon-"],
[class*=" icon-"] {
  /* use !important to prevent issues with browser extensions that change fonts */
  font-family: "icomoon" !important;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;

  /* Better Font Rendering =========== */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.footer {
  position: relative;
  display: flex;
  align-items: center;
  position: fixed;
  width: 70%;
  left: 15%;
  height: 4rem;
  background-color: #eee;
  bottom: 0;
}
.operation {
  position: absolute;
  right: 1rem;
}
i {
  cursor: pointer;
}
</style>
