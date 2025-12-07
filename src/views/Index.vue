<template>
  <div id="wrapper" class="wrapper">
    <div>
      <TopMenu />
    </div>
    <router-view />
    <Foot />
  </div>
</template>

<script>
import TopMenu from "../components/TopMenu";
import Foot from "../components/Foot";
import { ElConfigProvider } from "element-plus";



export default {
  name: "IndexLayout",
  components: {
    TopMenu,
    Foot,
  },
  data() {
    return {

    };
  },

  setup() {

  },
};
</script>

<style></style>
