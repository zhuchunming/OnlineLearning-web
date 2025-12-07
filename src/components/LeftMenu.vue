<template>
  <!-- 侧边栏 -->
  <nav id="sidebar">
    <div class="sidebar-header">
      <div class="d-flex align-items-center p-3">
        <i class="bi bi-shield-check text-white me-2" style="font-size: 1.5rem"></i>
        <h5 class="mb-0">在线学习平台</h5>
      </div>
    </div>



    <ul class="list-unstyled components" v-if="role == '管理员'">

      <li>
        <a href="#userSubmenu4" @click.prevent="toggleSubmenu('userSubmenu4')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-mortarboard me-2"></i>
            <span>学生管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu4') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu4') }" id="userSubmenu4">
          <li><router-link to="/studentsAdd"> <i class="bi bi-circle me-2"></i>添加学生</router-link></li>
          <li><router-link to="/studentsManage"> <i class="bi bi-circle me-2"></i>管理学生</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu3" @click.prevent="toggleSubmenu('userSubmenu3')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-person-workspace me-2"></i>
            <span>教师管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu3') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu3') }" id="userSubmenu3">
          <li><router-link to="/teachersAdd"> <i class="bi bi-circle me-2"></i>添加教师</router-link></li>
          <li><router-link to="/teachersManage"> <i class="bi bi-circle me-2"></i>管理教师</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu11" @click.prevent="toggleSubmenu('userSubmenu11')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-megaphone me-2"></i>
            <span>通知公告管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu11') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu11') }" id="userSubmenu11">
          <li><router-link to="/notificationsAdd"> <i class="bi bi-circle me-2"></i>添加通知公告</router-link></li>
          <li><router-link to="/notificationsManage"> <i class="bi bi-circle me-2"></i>管理通知公告</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu6" @click.prevent="toggleSubmenu('userSubmenu6')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-folder me-2"></i>
            <span>课程分类管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu6') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu6') }" id="userSubmenu6">
          <li><router-link to="/coursecategoriesAdd"> <i class="bi bi-circle me-2"></i>添加课程分类</router-link></li>
          <li><router-link to="/coursecategoriesManage"> <i class="bi bi-circle me-2"></i>管理课程分类</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu9" @click.prevent="toggleSubmenu('userSubmenu9')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-book me-2"></i>
            <span>课程管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu9') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu9') }" id="userSubmenu9">

          <li><router-link to="/courseManage2"> <i class="bi bi-circle me-2"></i>课程列表</router-link></li>

        </ul>
      </li>


      <li>
        <a href="#userSubmenu2" @click.prevent="toggleSubmenu('userSubmenu2')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-play-circle me-2"></i>
            <span>教学视频管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu2') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu2') }" id="userSubmenu2">

          <li><router-link to="/teachingvideosManage2"> <i class="bi bi-circle me-2"></i>教学视频列表</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu12" @click.prevent="toggleSubmenu('userSubmenu12')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-file-earmark-text me-2"></i>
            <span>教学课件管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu12') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu12') }" id="userSubmenu12">

          <li><router-link to="/teachingmaterialsManage2"> <i class="bi bi-circle me-2"></i>教学课件列表</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu5" @click.prevent="toggleSubmenu('userSubmenu5')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-question-circle me-2"></i>
            <span>题库管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu5') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu5') }" id="userSubmenu5">

          <li><router-link to="/questionsManage2"> <i class="bi bi-circle me-2"></i>试题列表</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu7" @click.prevent="toggleSubmenu('userSubmenu7')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-clipboard-check me-2"></i>
            <span>测试记录管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu7') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu7') }" id="userSubmenu7">

          <li><router-link to="/testrecordsManage2"> <i class="bi bi-circle me-2"></i>测试记录列表</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu10" @click.prevent="toggleSubmenu('userSubmenu10')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-chat-dots me-2"></i>
            <span>互动讨论管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu10') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu10') }" id="userSubmenu10">

          <li><router-link to="/coursemessageManage2"> <i class="bi bi-circle me-2"></i>互动讨论列表</router-link></li>

        </ul>
      </li>


      <li>
        <a href="#userSubmenu10" @click.prevent="toggleSubmenu('userSubmenu13')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-gear me-2"></i>
            <span>系统管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu13') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu13') }" id="userSubmenu13">

          <li><router-link to="/password"> <i class="bi bi-circle me-2"></i>修改登录密码</router-link></li>

        </ul>
      </li>



    </ul>



    <ul class="list-unstyled components" v-if="role == '教师'">




      <li>
        <a href="#userSubmenu9" @click.prevent="toggleSubmenu('userSubmenu9')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-book me-2"></i>
            <span>课程管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu9') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu9') }" id="userSubmenu9">
          <li><router-link to="/courseAdd"> <i class="bi bi-circle me-2"></i>添加课程</router-link></li>
          <li><router-link to="/courseManage"> <i class="bi bi-circle me-2"></i>管理课程</router-link></li>

        </ul>
      </li>


      <li>
        <a href="#userSubmenu2" @click.prevent="toggleSubmenu('userSubmenu2')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-play-circle me-2"></i>
            <span>教学视频管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu2') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu2') }" id="userSubmenu2">
          <li><router-link to="/teachingvideosAdd"> <i class="bi bi-circle me-2"></i>添加教学视频</router-link></li>
          <li><router-link to="/teachingvideosManage"> <i class="bi bi-circle me-2"></i>管理教学视频</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu12" @click.prevent="toggleSubmenu('userSubmenu12')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-file-earmark-text me-2"></i>
            <span>教学课件管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu12') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu12') }" id="userSubmenu12">
          <li><router-link to="/teachingmaterialsAdd"> <i class="bi bi-circle me-2"></i>添加教学课件</router-link></li>
          <li><router-link to="/teachingmaterialsManage"> <i class="bi bi-circle me-2"></i>管理教学课件</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu5" @click.prevent="toggleSubmenu('userSubmenu5')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-question-circle me-2"></i>
            <span>题库管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu5') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu5') }" id="userSubmenu5">
          <li><router-link to="/questionsAdd"> <i class="bi bi-circle me-2"></i>添加试题</router-link></li>
          <li><router-link to="/questionsManage"> <i class="bi bi-circle me-2"></i>管理试题</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu7" @click.prevent="toggleSubmenu('userSubmenu7')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-clipboard-check me-2"></i>
            <span>测试记录管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu7') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu7') }" id="userSubmenu7">
          <li><router-link to="/testrecordsManage"> <i class="bi bi-circle me-2"></i>管理测试记录</router-link></li>

        </ul>
      </li>

      <li>
        <a href="#userSubmenu10" @click.prevent="toggleSubmenu('userSubmenu10')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-chat-dots me-2"></i>
            <span>互动讨论管理</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu10') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu10') }" id="userSubmenu10">
          <li><router-link to="/coursemessageManage"> <i class="bi bi-circle me-2"></i>管理互动讨论</router-link></li>

        </ul>
      </li>


      <li>
        <a href="#userSubmenu10" @click.prevent="toggleSubmenu('userSubmenu13')"
          class="d-flex align-items-center justify-content-between">
          <div>
            <i class="bi bi-gear me-2"></i>
            <span>个人中心</span>
          </div>
          <i class="bi bi-chevron-down" :class="{ 'rotate-180': openSubmenus.includes('userSubmenu13') }"></i>
        </a>
        <ul class="collapse list-unstyled" :class="{ show: openSubmenus.includes('userSubmenu13') }" id="userSubmenu13">
          <li><router-link to="/teachersInfo"> <i class="bi bi-circle me-2"></i>修改个人信息</router-link></li>
          <li><router-link to="/password"> <i class="bi bi-circle me-2"></i>修改登录密码</router-link></li>

        </ul>
      </li>



    </ul>



    <div class="sidebar-footer">
      <a href="javascript:void(0);" @click="exit" class="d-flex align-items-center text-white text-decoration-none p-3">
        <i class="bi bi-box-arrow-left me-2"></i>
        <span>退出登录</span>
      </a>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'LeftMenu',
  data() {
    return {
      userLname: '',
      role: '',
      activeMenuItem: 'dashboard',
      openSubmenus: [],
    };
  },
  mounted() {
    this.userLname = sessionStorage.getItem('userLname');
    this.role = sessionStorage.getItem('role');
  },
  methods: {
    setActiveMenuItem(menuItem) {
      this.activeMenuItem = menuItem;
    },
    toggleSubmenu(submenuId) {
      const index = this.openSubmenus.indexOf(submenuId);
      if (index === -1) {
        // Close other submenus before opening new one
        this.openSubmenus = [submenuId];
      } else {
        this.openSubmenus.splice(index, 1);
      }
    },
    exit() {
      this.$confirm('确认退出吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          sessionStorage.removeItem('userLname');
          sessionStorage.removeItem('role');
          location.href = "/";
        })
        .catch(() => { });
    },
  },
};
</script>

<style scoped>
.bi-chevron-down {
  transition: transform 0.3s ease;
}

.rotate-180 {
  transform: rotate(180deg);
}

.collapse {
  transition: all 0.3s ease-out;
}

.collapse.show {
  display: block;
}

.sub-menu-item {
  display: flex;
  align-items: center;
  padding: 8px 15px;
  transition: all 0.3s ease;
}

.sub-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateX(5px);
}

.sub-menu-item i {
  margin-right: 10px;
  font-size: 14px;
}

.left-menu {
  width: 250px;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 999;
  background: #fff;
  transition: all 0.3s;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

#content {
  width: calc(100% - 250px);
  margin-left: 250px;
  transition: all 0.3s;
  min-height: 100vh;
}

:global(.sidebar-collapsed) #content {
  margin-left: 0;
  width: 100%;
}

:global(.sidebar-collapsed) .left-menu {
  margin-left: -250px;
}
</style>
