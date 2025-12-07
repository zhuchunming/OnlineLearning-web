<template>



  <header class="header sticky-header">
    <!-- Header Top Area -->
    <div class="header-top-area">
      <div class="container">
        <div class="header-top-inner">
          <div class="header-bottom-inner">
            <a href="/index" class="header-logo">
              <img src="../assets/img/logoicon.png" alt="slimfit">
              <div class="gradient-text">九皋教育</div>
            </a>
          <nav class="sf-navigation">
            <ul>
              <li><a href="/index">网站首页</a> </li>
              <li><a href="/notificationsList">通知公告</a></li>
              <li><a href="/courseList">课程中心</a></li>
              <li><a href="/student">个人中心</a></li>


            </ul>
          </nav>
          <ul class="header-icons">
            <li>
              <button class="header-search-trigger" @click="showSearchDialog">
                <i class="ti ti-search"></i>
              </button>
            </li>
          </ul>
        </div>
          <!-- <ul class="header-options"> -->

            <ul class="header-options" v-if="islogin">
              <li> <a href="/reg">学生注册</a></li>
              <li> <a href="/slogin">学生登录</a></li>
            </ul>
            <ul class="header-options" v-else>
              <li> 欢迎您：<a href="javascript:void(0);" style="color: red;">{{ lname }}</a>
                &nbsp;|&nbsp;
                <a href="javascript:void(0);" @click="exit">退出登录</a>
              </li>
            </ul>

          <!-- </ul> -->
        </div>
      </div>
    </div>
    <!--// Header Top Area -->
    <!-- Header Bottom Area -->
    <div class="header-bottom-area d-none d-lg-block">
      <div class="container">
        <!-- <div class="header-bottom-inner"><a href="/index" class="header-logo">
            <img src="../assets/images/logo-light.png" alt="slimfit">
          </a>
          <nav class="sf-navigation">
            <ul>
              <li><a href="/index">网站首页</a> </li>
              <li><a href="/notificationsList">通知公告</a></li>
              <li><a href="/courseList">课程中心</a></li>
              <li><a href="/student">个人中心</a></li>


            </ul>
          </nav>
          <ul class="header-icons">
            <li>
              <button class="header-search-trigger" @click="showSearchDialog">
                <i class="ti ti-search"></i>
              </button>
            </li>


          </ul>
        </div> -->
      </div>
    </div>
    <!--// Header Bottom Area -->

    <!-- 搜索弹窗 -->
    <el-dialog v-model="searchDialogVisible" title="课程搜索" width="40%" custom-class="search-dialog">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item>
            <el-input v-model="searchForm.keyword" placeholder="请输入课程名称" prefix-icon="el-icon-search"
              @keyup.enter="handleSearch" style="width: 400px;">
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 搜索结果列表 -->
      <div class="search-results" v-if="searchResults.length > 0">
        <div v-for="course in searchResults" :key="course.cid" class="course-item" @click="goToCourse(course)">
          <div class="course-image">
            <img :src="'http://localhost:8088/OnlineLearning/' + course.cimage" :alt="course.cname">
          </div>
          <div class="course-info">
            <h3>{{ course.cname }}</h3>
            <p class="teacher">授课教师：{{ course.tname }}</p>
          </div>
        </div>
      </div>
      <div v-else-if="hasSearched" class="no-results">
        暂无匹配的课程
      </div>
    </el-dialog>

  </header>


</template>
<script>
import request, { base } from "../../utils/http";
import "../assets/css/qbootstrap.min.css";
import "../assets/css/qplugins.css";
import "../assets/css/qstyle.css";
import "../assets/css/qcustom.css";
export default {
  name: "TopMenu",
  data() {
    return {
      islogin: true,
      lname: '',
      searchDialogVisible: false,
      searchForm: {
        keyword: ''
      },
      searchResults: [],
      hasSearched: false
    };
  },
  mounted() {
    this.lname = sessionStorage.getItem("lname");
    if (this.lname) {
      this.islogin = false;
    }
  },
  methods: {
    // 显示搜索弹窗
    showSearchDialog() {
      this.searchDialogVisible = true;
      this.searchResults = [];
      this.hasSearched = false;
    },

    // 处理搜索
    async handleSearch() {
      try {
        const params = {
          condition: " and cname like '%" + this.searchForm.keyword + "%' ",
        };
        const res = await request.post(base + "/course/list?currentPage=1&pageSize=1000", params);
        this.searchResults = res.resdata;
        this.hasSearched = true;
      } catch (error) {
        console.error("搜索课程失败", error);
        this.$message.error("搜索失败");
      }
    },

    // 跳转到课程详情
    goToCourse(course) {
      this.searchDialogVisible = false;
      location.href = "/courseView?id=" + course.cid;
    },

    exit: function () {
      var _this = this;
      this.$confirm("确认退出吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          sessionStorage.removeItem("lname");
          location.href = "/index";
        })
        .catch(() => { });
    },
  },
};
</script>

<style scoped>
.search-dialog {
  max-height: 80vh;
  overflow-y: auto;
}

.search-form {
  margin-bottom: 20px;
}

.search-results {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.course-item {
  display: flex;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
}

.course-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.course-image {
  width: 120px;
  height: 120px;
  overflow: hidden;
}

.course-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.course-info {
  flex: 1;
  padding: 15px;
}

.course-info h3 {
  margin: 0 0 10px;
  font-size: 16px;
  color: #303133;
}

.course-info p {
  margin: 5px 0;
  font-size: 14px;
  color: #606266;
}

.no-results {
  text-align: center;
  color: #909399;
  padding: 30px;
}

.header-search-trigger {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}

.header-search-trigger:hover {
  color: #409EFF;
}
.header-bottom-inner{
  width: 80%;
}
/* logo容器：Flex布局 + 垂直居中核心 */
.header-logo {
  display: flex;
  align-items: center; /* 关键：垂直方向居中对齐子元素 */
  justify-content: flex-start; /* 水平靠左（可选） */
  text-decoration: none; /* 去掉a标签下划线（可选） */
  height: 40px; /* 与图片高度一致，确保整体容器高度统一 */
  line-height: 40px; /* 兜底对齐，避免文字行高异常 */
}

/* logo图片样式 */
.header-logo img {
  width: 45px;
  height: 40px;
  margin-right: 10px;
  display: block; /* 去掉图片默认行内空白，避免底部偏移 */
}

/* 渐变文字样式（保留原有渐变，优化对齐） */
.gradient-text {
  font-size: 24px;
  font-weight: 600; /* 统一权重（你之前写了700和600，这里统一） */
  /* 渐变核心属性 */
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  background-image: linear-gradient(
    to right,
    #4567ec,
    #5d8dcf
  );
  /* 对齐优化：行高与图片高度一致，垂直居中 */
  line-height: 40px; 
  /* 可选：防止文字基线偏移 */
  vertical-align: middle;
}

nav.sf-navigation ul li a {
    display: inline-block;
    line-height: 24px;
    font-size: 14px;
    text-transform: uppercase;
    font-weight: 400;
    color: #383838;
    padding: 17px 20px;
}
.header-top-area{
  border-bottom: 1px solid #ccc;
}
</style>
