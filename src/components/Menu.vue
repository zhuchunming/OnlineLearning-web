<template>

  <div class="col-lg-3">
    <ul class="nav myaccount-tab-trigger" id="account-page-tab" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" id="account-dashboard-tab" data-toggle="tab" href="#account-dashboard" role="tab"
          aria-controls="account-dashboard" aria-selected="true">
          我的菜单
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/student" role="tab" aria-controls="account-orders"
          aria-selected="false">欢迎页面
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/favorites_manage" role="tab" aria-controls="account-orders"
          aria-selected="false">我的收藏
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/testrecords_manage" role="tab" aria-controls="account-orders"
          aria-selected="false">我的测试记录
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/coursemessage_manage" role="tab"
          aria-controls="account-orders" aria-selected="false">我的互动讨论
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/info" role="tab" aria-controls="account-orders"
          aria-selected="false">修改个人信息
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" href="/spassword" role="tab" aria-controls="account-orders"
          aria-selected="false">修改登录密码
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="account-orders-tab" @click="quit()" style="cursor: pointer;color: white;" role="tab"
          aria-controls="account-orders" aria-selected="false">退出登录
        </a>
      </li>

    </ul>
  </div>
</template>
<script>
export default {
  name: "Menu",
  data() {
    return {

    };
  },
  mounted() {
    //判断是否登录
    var lname = sessionStorage.getItem("lname");
    if (lname == null) {
      //弹出提示
      this.$message({
        message: "请先登录",
        type: "warning",
        offset: 320,
      });
      //跳转到登录页面
      this.$router.push("/login");
    }
  },
  methods: {
    quit() {
      var _this = this;
      this.$confirm("确认退出吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          sessionStorage.removeItem("lname");
          _this.$router.push("/login");
        })
        .catch(() => { });
    },

  },
};
</script>

<style>

</style>
