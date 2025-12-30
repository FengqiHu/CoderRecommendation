<template>
  <div id="app">
    <img
      class="mehe"
      style="background-size: 100% 100%;
      position: fixed;
      width: 100vw;
      height: 100vh;
      left: 0;
      top: 0;"
      src="http://localhost:8080/static/cover2.jpg"
      alt=""
    /><router-view />
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>

<style scoped>
#app {
  width: 100%;
  background: #f5f6f7;
}
</style>
