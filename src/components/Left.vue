<template>
  <div class="col-lg-3 order-2 order-lg-1">
    <div class="widgets">
      <main id="course-detail-page">
        <div>
          <div>
            <h2>课程分类</h2>
            <ul>
              <!-- 一级菜单：基础阶段 -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('basic')" :class="{ active: activeFirstMenu === 'basic' }">
                  <span>【基础阶段】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.basic }"></i>
                </button>
                <ul class="menu-expand" :class="{ open: firstMenuOpen.basic }">
                  <li class="submenu-item">
                    <!-- 修复：方法名改为 handleSubMenuClick -->
                    <button @click.stop="handleSubMenuClick('M1')" :class="{ active: activeSubMenu === 'M1' }">
                      <span>M1</span>
                      <i class="fa fa-chevron-down" :class="{ 'rotate-180': subMenuOpen.M1 }"></i>
                    </button>
                  </li>
                  <li class="submenu-item">
                    <button @click.stop="handleSubMenuClick('M2')" :class="{ active: activeSubMenu === 'M2' }">
                      <span>M2</span>
                      <i class="fa fa-chevron-down" :class="{ 'rotate-180': subMenuOpen.M2 }"></i>
                    </button>
                  </li>
                  <li class="submenu-item">
                    <button @click.stop="handleSubMenuClick('M3')" :class="{ active: activeSubMenu === 'M3' }">
                      <span>M3</span>
                      <i class="fa fa-chevron-down" :class="{ 'rotate-180': subMenuOpen.M3 }"></i>
                    </button>
                  </li>
                  <li><a href="#" @click.prevent="setActiveLink('M4')" :class="{ active: activeLink === 'M4' }">M4</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M5')" :class="{ active: activeLink === 'M5' }">M5</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M6')" :class="{ active: activeLink === 'M6' }">M6</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M7')" :class="{ active: activeLink === 'M7' }">M7</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M8')" :class="{ active: activeLink === 'M8' }">M8</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M9')" :class="{ active: activeLink === 'M9' }">M9</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M10')" :class="{ active: activeLink === 'M10' }">M10</a></li>
                </ul>
              </li>

              <!-- 一级菜单：专业阶段 -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('professional')" :class="{ active: activeFirstMenu === 'professional' }">
                  <span>【专业阶段】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.professional }"></i>
                </button>
                <ul class="menu-expand" :class="{ open: firstMenuOpen.professional }">
                  <li class="submenu-item">
                    <button @click.stop="handleSubMenuClick('M11')" :class="{ active: activeSubMenu === 'M11' }">
                      <span>M11</span>
                      <i class="fa fa-chevron-down" :class="{ 'rotate-180': subMenuOpen.M11 }"></i>
                    </button>
                  </li>
                  <li><a href="#" @click.prevent="setActiveLink('M12')" :class="{ active: activeLink === 'M12' }">M12</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M13')" :class="{ active: activeLink === 'M13' }">M13</a></li>
                  <li><a href="#" @click.prevent="setActiveLink('M14')" :class="{ active: activeLink === 'M14' }">M14</a></li>
                </ul>
              </li>

              <!-- 一级菜单：大综合 -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('comprehensive')" :class="{ active: activeFirstMenu === 'comprehensive' }">
                  <span>【大综合】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.comprehensive }"></i>
                </button>
              </li>

              <!-- 一级菜单：PC LAW -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('pclaw')" :class="{ active: activeFirstMenu === 'pclaw' }">
                  <span>【PC LAW】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.pclaw }"></i>
                </button>
              </li>

              <!-- 一级菜单：PC-BA -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('pcba')" :class="{ active: activeFirstMenu === 'pcba' }">
                  <span>【PC-BA】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.pcba }"></i>
                </button>
              </li>

              <!-- 一级菜单：PC TAX -->
              <li class="menu-item">
                <button @click="toggleFirstMenu('pctax')" :class="{ active: activeFirstMenu === 'pctax' }">
                  <span>【PC TAX】</span>
                  <i class="fa fa-chevron-down" :class="{ 'rotate-180': firstMenuOpen.pctax }"></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </main>

      <div class="single-widget single-widget-product">
        <h6 class="widget-title">最新课程</h6>
        <div class="widget-product-inner">
          <div class="product-item product-item-mini" v-for="(item, index) in list2" :key="index">
            <div class="product-item-topside">
              <div class="product-item-images">
                <img :src="'http://localhost:8088/OnlineLearning/' + item.cimage">
              </div>
              <ul class="product-item-actions">
                <li>
                  <a :href="'courseView?id=' + item.cid">
                    <i class="ti ti-eye"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div class="product-item-bottomside">
              <h6>
                <a :href="'courseView?id=' + item.cid">{{ item.cname }}</a>
              </h6>
              <span class="pricebox">课时：{{ item.thours }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request, { base } from "../../utils/http";
export default {
  name: "Left",
  data() {
    return {
      list1: "",
      list2: "",
      listLoading: false,
      // 一级菜单展开状态（key对应菜单标识）
      firstMenuOpen: {
        basic: true, // 基础阶段默认展开
        professional: false,
        comprehensive: false,
        pclaw: false,
        pcba: false,
        pctax: false,
      },
      // 一级菜单激活（高亮）状态
      activeFirstMenu: "basic", // 默认高亮基础阶段
      // 二级菜单展开状态
      subMenuOpen: {
        M1: true, // M1默认展开
        M2: false,
        M3: false,
        M11: false,
      },
      // 二级菜单激活状态
      activeSubMenu: "M1", // 默认高亮M1
      // 普通链接（M4-M14）激活状态
      activeLink: "",
    };
  },
  mounted() {
    this.getlist1();
    this.getlist2();
  },
  methods: {
    // 获取课程分类
    getlist1() {
      let para = {};
      this.listLoading = true;
      let url = base + "/coursecategories/list?currentPage=1&pageSize=60";
      request.post(url, para).then((res) => {
        this.list1 = res.resdata;
        this.listLoading = false;
      });
    },

    // 获取最新课程
    getlist2() {
      let para = {};
      this.listLoading = true;
      let url = base + "/course/list?currentPage=1&pageSize=5";
      request.post(url, para).then((res) => {
        this.list2 = res.resdata;
        this.listLoading = false;
      });
    },

    // 一级菜单折叠/展开 + 高亮
    toggleFirstMenu(menuKey) {
      // 折叠所有其他一级菜单
      Object.keys(this.firstMenuOpen).forEach((key) => {
        if (key !== menuKey) {
          this.firstMenuOpen[key] = false;
        }
      });
      // 切换当前一级菜单
      this.firstMenuOpen[menuKey] = !this.firstMenuOpen[menuKey];
      this.activeFirstMenu = menuKey;
      // 仅重置普通链接高亮，保留二级菜单高亮（关键优化）
      this.activeLink = "";
    },

    // 二级菜单点击：展开/折叠 + 强制高亮（核心方法）
    handleSubMenuClick(subKey) {
      // 1. 折叠所有其他二级菜单
      Object.keys(this.subMenuOpen).forEach((key) => {
        if (key !== subKey) {
          this.subMenuOpen[key] = false;
        }
      });
      // 2. 切换当前二级菜单展开状态
      this.subMenuOpen[subKey] = !this.subMenuOpen[subKey];
      // 3. 强制设置当前二级菜单高亮（无论展开/折叠，都高亮）
      this.activeSubMenu = subKey;
      // 4. 重置普通链接高亮
      this.activeLink = "";
    },

    // 普通链接点击高亮
    setActiveLink(linkKey) {
      // 重置二级菜单高亮
      this.activeSubMenu = "";
      // 设置当前链接高亮
      this.activeLink = linkKey;
    },
  },
};
</script>

<style>
page-content {
  background-color: #f7f8fa !important;
}

#course-detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
}

#course-detail-page > div {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

#course-detail-page > div > div:first-child {
  width: 100%;
  background-color: #ffffff;
  border-radius: 12px;
box-shadow: 1px 1px 4px 1px rgba(0, 0, 0, 0.2);
  padding: 16px;
  position: sticky;
  top: 96px;
  height: fit-content;
}

#course-detail-page > div > div:first-child > h2 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e6eb;
}

#course-detail-page > div > div:first-child ul {
  margin-top: 4px;
  padding: 0;
  list-style-type: none;
}

#course-detail-page > div > div:first-child ul > li + li {
  margin-top: 4px;
}

#course-detail-page > div > div:first-child button {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  border: none;
  background: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: inherit;
  color: inherit;
}

/* 一级菜单激活（高亮）样式 */
#course-detail-page > div > div:first-child .menu-item button.active {
  background-color: #f7f8fa;
  color: #165dff;
  font-weight: bold;
}

#course-detail-page > div > div:first-child button:hover {
  background-color: #f7f8fa;
}

#course-detail-page > div > div:first-child .menu-item button span {
  font-weight: 500;
}

#course-detail-page > div > div:first-child .menu-item button i {
  font-size: 12px;
  transition: all 0.3s ease;
}

#course-detail-page > div > div:first-child .menu-expand {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  padding-left: 16px;
  margin-top: 4px;
}

#course-detail-page > div > div:first-child .menu-expand.open {
  max-height: 500px;
}

/* 二级菜单激活高亮（强化样式，确保视觉明显） */
#course-detail-page > div > div:first-child .submenu-item button.active {
  background-color: #e8f3ff; /* 浅蓝背景，更醒目 */
  color: #165dff;
  font-weight: bold;
}

#course-detail-page > div > div:first-child .submenu-item button {
  color: #4e5969;
}

#course-detail-page > div > div:first-child .rotate-180 {
  transform: rotate(180deg);
}

#course-detail-page > div > div:first-child .menu-expand a {
  display: block;
  padding: 8px 12px;
  border-radius: 6px;
  color: #4e5969;
  text-decoration: none;
  transition: all 0.3s ease;
}

/* 普通链接激活高亮 */
#course-detail-page > div > div:first-child .menu-expand a.active {
  background-color: #e8f3ff;
  color: #165dff;
  font-weight: 600;
}

#course-detail-page > div > div:first-child .menu-expand a:hover {
  background-color: #f7f8fa;
  color: #165dff;
}

/* 以下样式无需修改 */
#course-detail-page > div > div:last-child {
  width: 100%;
}

#course-detail-page > div > div:last-child > div:first-child {
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 24px;
  margin-bottom: 24px;
}

#course-detail-page > div > div:last-child > div:first-child h1 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

#course-detail-page > div > div:last-child > div:first-child > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  color: #4e5969;
  font-size: 14px;
  gap: 16px;
}

#course-detail-page > div > div:last-child > div:first-child > div span {
  display: inline-flex;
  align-items: center;
}

#course-detail-page > div > div:last-child > div:first-child > div span i {
  margin-right: 4px;
}

#course-detail-page > div > div:last-child > div:first-child > div .fa-star {
  color: #facc15;
}

#course-detail-page > div > div:last-child > div:nth-child(2) {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div {
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:first-child {
  position: relative;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:first-child img {
  width: 100%;
  height: 192px;
  object-fit: cover;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:first-child span {
  position: absolute;
  top: 12px;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 6px;
  color: #ffffff;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:first-child span:first-child {
  left: 12px;
  background-color: rgba(22, 93, 255, 0.9);
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:first-child span:last-child {
  right: 12px;
  background-color: rgba(255, 125, 0, 0.9);
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child {
  padding: 20px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child h3 {
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 8px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > p {
  color: #4e5969;
  font-size: 14px;
  margin-bottom: 16px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:first-of-type {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:first-of-type span {
  background-color: #f7f8fa;
  color: #272e3b;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 6px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type > div span:first-child {
  color: #ff7d00;
  font-weight: 700;
  font-size: 20px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type > div span:last-child {
  color: #86909c;
  font-size: 14px;
  text-decoration: line-through;
  margin-left: 8px;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type button {
  background-color: #165dff;
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type button:hover {
  background-color: rgba(22, 93, 255, 0.9);
}

#course-detail-page > div > div:last-child > div:nth-child(2) > div > div:last-child > div:last-of-type button i {
  margin-right: 4px;
}

#course-detail-page > div > div:last-child > div:last-child {
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 24px;
  margin-top: 24px;
}

#course-detail-page > div > div:last-child > div:last-child h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e6eb;
}

#course-detail-page > div > div:last-child > div:last-child > div {
  color: #272e3b;
}

#course-detail-page > div > div:last-child > div:last-child > div > * + * {
  margin-top: 16px;
}

#course-detail-page > div > div:last-child > div:last-child > div h3 {
  font-weight: 500;
  font-size: 18px;
  color: #1d2129;
}

#course-detail-page > div > div:last-child > div:last-child > div ul {
  list-style-type: disc;
  padding-left: 20px;
}

#course-detail-page > div > div:last-child > div:last-child > div ul > li + li {
  margin-top: 8px;
}
</style>