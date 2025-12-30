<template>
  <div class="mainWrapper">
    <content-list :contentList="contentList"></content-list>
  </div>
</template>

<script>
import contentList from "@/pages/common/contentList";

export default {
  props: ["contentList"],
  name: "homepageMain",
  components: {
    contentList
  },
  data: {}
};
</script>

<style lang="stylus" scoped></style>
