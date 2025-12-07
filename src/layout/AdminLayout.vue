<template>
  <div class="admin-wrapper" :class="{ 'sidebar-collapsed': isCollapsed }">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="brand">
          <span class="brand-text" v-show="!isCollapsed">管理系统</span>
        </div>
        <el-icon class="collapse-btn" @click="toggleSidebar">
          <component :is="isCollapsed ? 'Expand' : 'Fold'" />
        </el-icon>
      </div>

      <div class="sidebar-user">
        <el-avatar :size="40" src="https://example.com/avatar.jpg" />
        <div class="user-info" v-show="!isCollapsed">
          <h4>管理员</h4>
          <span>超级管理员</span>
        </div>
      </div>

      <el-menu
        :collapse="isCollapsed"
        :default-active="activeMenu"
        class="sidebar-menu"
        :unique-opened="true"
        router
      >
        <el-menu-item index="/dashboard">
          <el-icon><Monitor /></el-icon>
          <template #title>控制台</template>
        </el-menu-item>

        <el-sub-menu index="1">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/users/list">用户列表</el-menu-item>
          <el-menu-item index="/users/roles">角色管理</el-menu-item>
          <el-menu-item index="/users/permissions">权限设置</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="2">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>内容管理</span>
          </template>
          <el-menu-item index="/content/articles">文章管理</el-menu-item>
          <el-menu-item index="/content/categories">分类管理</el-menu-item>
          <el-menu-item index="/content/tags">标签管理</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="3">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </template>
          <el-menu-item index="/settings/basic">基础设置</el-menu-item>
          <el-menu-item index="/settings/security">安全设置</el-menu-item>
          <el-menu-item index="/settings/logs">系统日志</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </aside>

    <!-- 主要内容区 -->
    <div class="main-container">
      <!-- 顶部导航栏 -->
      <header class="main-header">
        <div class="header-left">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ currentRoute }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <div class="header-actions">
            <el-tooltip content="全屏" placement="bottom">
              <el-button class="action-btn" circle @click="toggleFullscreen">
                <el-icon><FullScreen /></el-icon>
              </el-button>
            </el-tooltip>

            <el-tooltip content="消息" placement="bottom">
              <el-badge :value="3" class="action-badge">
                <el-button class="action-btn" circle>
                  <el-icon><Bell /></el-icon>
                </el-button>
              </el-badge>
            </el-tooltip>

            <el-dropdown trigger="click">
              <el-avatar :size="32" src="https://example.com/avatar.jpg" />
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>
                    <el-icon><User /></el-icon>个人信息
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <el-icon><Lock /></el-icon>修改密码
                  </el-dropdown-item>
                  <el-dropdown-item divided @click="handleLogout">
                    <el-icon><SwitchButton /></el-icon>退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </header>

      <!-- 页面内容区 -->
      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  Monitor,
  User,
  Document,
  Setting,
  Bell,
  FullScreen,
  Lock,
  SwitchButton,
  Fold,
  Expand,
} from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';

const route = useRoute();
const router = useRouter();
const isCollapsed = ref(false);
const activeMenu = computed(() => route.path);
const currentRoute = computed(() => route.meta.title || '页面');

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value;
};

const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
};

const handleLogout = async () => {
  try {
    await router.push('/login');
    ElMessage.success('退出成功');
  } catch (error) {
    ElMessage.error('退出失败');
  }
};
</script>

<style lang="scss" scoped>
.admin-wrapper {
  min-height: 100vh;
  display: flex;
  background-color: #f6f8fa;

  &.sidebar-collapsed {
    .sidebar {
      width: 64px;
    }

    .main-container {
      margin-left: 64px;
    }
  }
}

.sidebar {
  width: 250px;
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  position: fixed;
  height: 100vh;
  transition: all 0.3s;
  z-index: 1000;
  display: flex;
  flex-direction: column;

  .sidebar-header {
    height: 64px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #eef2f6;

    .brand {
      display: flex;
      align-items: center;

      .brand-text {
        font-size: 18px;
        font-weight: 600;
        color: #1a1f36;
      }
    }

    .collapse-btn {
      cursor: pointer;
      font-size: 20px;
      color: #64748b;

      &:hover {
        color: #1e293b;
      }
    }
  }

  .sidebar-user {
    padding: 20px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid #eef2f6;

    .user-info {
      h4 {
        margin: 0;
        font-size: 14px;
        color: #1e293b;
      }

      span {
        font-size: 12px;
        color: #64748b;
      }
    }
  }

  .sidebar-menu {
    flex: 1;
    border: none;

    :deep(.el-menu-item),
    :deep(.el-sub-menu__title) {
      height: 50px;

      &:hover {
        background: #f8fafc;
      }

      &.is-active {
        background: #eef2ff;
        color: #4f46e5;

        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: #4f46e5;
        }
      }
    }
  }
}

.main-container {
  flex: 1;
  margin-left: 250px;
  transition: all 0.3s;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-header {
  height: 64px;
  background: #ffffff;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 900;

  .header-actions {
    display: flex;
    align-items: center;
    gap: 16px;

    .action-btn {
      padding: 8px;
      color: #64748b;

      &:hover {
        color: #1e293b;
      }
    }

    .action-badge {
      :deep(.el-badge__content) {
        z-index: 901;
      }
    }
  }
}

.main-content {
  flex: 1;
  padding: 24px;

  :deep(.el-card) {
    border-radius: 12px;
    border: none;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

    .el-card__header {
      border-bottom: 1px solid #eef2f6;
      padding: 16px 20px;
    }

    .el-card__body {
      padding: 20px;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .admin-wrapper {
    .sidebar {
      transform: translateX(-100%);

      &.show {
        transform: translateX(0);
      }
    }

    .main-container {
      margin-left: 0;
    }
  }
}
</style>

