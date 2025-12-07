<template>
  <div class="divlist">
    <!-- <ul>

      <li class="widthk4" v-for="item in colist" :key="item.cid">
        <a :href="'courseView?id=' + item.cid"><img :src="'http://localhost:8088/OnlineLearning/' + item.cimage"
            style="width: 184px;height: 120px;" /></a>
        <span class="wspan"><a :href="'courseView?id=' + item.cid">{{ item.cname }}</a></span>
      </li>

    </ul> -->
     <!-- 课程卡片网格 -->
    <div class="course-grid">
      <!-- 课程卡片1 -->
      <div class="course-card">
        <div class="card-img-wrapper">
          <img src="../../assets/img_bak/m1gy.png" alt="M1 Accounting（国语）">
          <!-- <div class="tag tag-primary">基础阶段</div> -->
          <!-- <div class="tag tag-accent">热门</div> -->
        </div>
        <div class="card-content">
          <h3>M1 Accounting（国语）</h3>
          <p>
            基础会计课程，国语授课，适合零基础学员快速入门，掌握会计核心基础知识
          </p>
          <div class="card-meta">
            <i class="fa fa-user-circle"></i>
            <span>张教授</span>
            <span class="divider">•</span>
            <i class="fa fa-clock-o"></i>
            <span>48课时</span>
          </div>
          <div class="card-footer">
            <span class="price">¥299</span>
            <a href="#" class="detail-btn">查看详情</a>
          </div>
        </div>
      </div>
      
      <!-- 课程卡片2 -->
      <div class="course-card">
        <div class="card-img-wrapper">
          <img src="../../assets/img_bak/m1yy.png" alt="M1 Accounting（英语）">
          <!-- <div class="tag tag-primary">基础阶段</div> -->
          <!-- <div class="tag tag-secondary">国际课程</div> -->
        </div>
        <div class="card-content">
          <h3>M1 Accounting（英语）</h3>
          <p>
            This course is a basic accounting introductory course, taughtentirely in English, suitable for students with an Englishfoundation.The course adopts international ....
          </p>
          <div class="card-meta">
            <i class="fa fa-user-circle"></i>
            <span>李教授</span>
            <span class="divider">•</span>
            <i class="fa fa-clock-o"></i>
            <span>56课时</span>
          </div>
          <div class="card-footer">
            <span class="price">¥399</span>
            <a href="#" class="detail-btn">查看详情</a>
          </div>
        </div>
      </div>
    
    </div>
  </div>
  <el-pagination @current-change="handleCurrentChange" :current-page="page.currentPage" :page-size="page.pageSize"
    background layout="total, prev, pager, next, jumper" :total="page.totalCount"
    style="float: right; margin: 10px 20px 0 0"></el-pagination>


</template>
<script>
import request, { base } from "../../../utils/http";
export default {
  name: "CourseList",
  data() {
    return {
      page: {
        currentPage: 1, // 当前页
        pageSize: 12, // 每页显示条目个数
        totalCount: 0, // 总条目数
      },
      colist: "",
      catid: "",

    };
  },
  created() {
    this.catid = this.$route.query.catid == undefined ? "0" : this.$route.query.catid;
    this.getDatas();

  },
  methods: {

    // 分页
    handleCurrentChange(val) {
      this.page.currentPage = val;
      this.getDatas();
    },

    //获取列表数据
    getDatas() {
      let para = {
        catid: this.catid,
      };
      this.listLoading = true;
      let url = base + "/course/list?currentPage=" + this.page.currentPage + "&pageSize=" + this.page.pageSize;
      request.post(url, para).then((res) => {
        if (res.resdata.length > 0) {
          this.isPage = true;
        } else {
          this.isPage = false;
        }
        this.page.totalCount = res.count;
        this.colist = res.resdata;
        this.listLoading = false;
      });
    },

  },
};
</script>

<style>
/* 核心：Grid布局 - 一行4列，超出自动换行（Grid天然支持换行） */
.course-grid {
  display: grid;
  /* 关键：repeat(2, 1fr) 固定2列，每列宽度均分 */
  grid-template-columns: repeat(2, 1fr);
  /* 列间距（左右） */
  column-gap: 16px;
  /* 行间距（上下） */
  row-gap: 20px;
  /* 容器内边距，避免贴边 */
  padding: 16px;
  /* 宽度100%，适应父容器 */
  width: 100%;
  /* 盒模型：padding不影响宽度 */
  box-sizing: border-box;
  /* 可选：防止容器溢出 */
  overflow: visible;
}

/* 课程卡片样式：保证统一尺寸 */
.course-card {
  /* 卡片最小高度，避免内容少的卡片过短 */
  min-height: 400px;
  /* 卡片边框/圆角/阴影 */
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  /* 卡片内元素垂直排列 */
  display: flex;
  flex-direction: column;
  /* 防止卡片内容溢出 */
  box-sizing: border-box;
}

/* 卡片hover效果 */
.course-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
}

/* 图片容器：固定高度，避免拉伸 */
.card-img-wrapper {
  height: 180px;
  overflow: hidden;
}

.card-img-wrapper img {
  width: 100%;
  height: 100%;
  /* 等比缩放，覆盖容器 */
  object-fit: cover;
  /* 图片hover放大 */
  transition: transform 0.3s ease;
}

.course-card:hover .card-img-wrapper img {
  transform: scale(1.05);
}

/* 卡片内容区：填充剩余高度，保证footer在底部 */
.card-content {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

/* 课程标题：最多2行，超出省略 */
.card-content h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 课程描述：最多3行，超出省略，填充剩余空间 */
.card-content p {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0 0 12px 0;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 卡片元信息（讲师/课时） */
.card-meta {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #999;
  margin-bottom: 12px;
}

.card-meta .divider {
  margin: 0 6px;
}

/* 卡片底部（价格+按钮）：固定在底部 */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5 !important;
  background: transparent !important;
}

/* 价格样式 */
.price {
  font-size: 18px;
  font-weight: 700;
  color: #ff6700;
}

/* 查看详情按钮 */
.detail-btn {
  padding: 6px 12px;
  background-color: #1890ff;
  color: #fff !important;
  border-radius: 4px;
  font-size: 14px;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.detail-btn:hover {
  background-color: #096dd9;
}

/* 【备选方案】Flex布局实现（兼容极旧浏览器）
.course-grid {
  display: flex;
  flex-wrap: wrap;  // 核心：超出自动换行
  gap: 16px 20px;   // 间距（水平16px，垂直20px）
  padding: 16px;
  width: 100%;
  box-sizing: border-box;
}
.course-card {
  width: calc((100% - 3 * 16px) / 4);  // 4列宽度 = (总宽度 - 3个间距)/4
  min-height: 400px;
  // 其他样式不变
}
*/

/* 响应式适配：小屏幕自动调整列数 */
/* 平板（≤1200px）：2列 */
@media (max-width: 1200px) {
  .course-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  /* Flex方案适配：
  .course-card {
    width: calc((100% - 1 * 16px) / 2);
  }
  */
}

/* 手机（≤768px）：1列 */
@media (max-width: 768px) {
  .course-grid {
    grid-template-columns: 1fr;
  }
  /* Flex方案适配：
  .course-card {
    width: 100%;
  }
  */
}
</style>
