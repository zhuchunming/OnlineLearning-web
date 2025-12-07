<template>
    <!--幻灯片大图开始-->
    <!-- <div id="banner_main">
        <div id="banner" class="banner" style="height: 400px;">
            <div class="swiper-container swiper-container1">
                <div class="swiper-wrapper">
                    <div class="swiper-slide">
                        <img style="width: 100%; height: 405px" :src="banner1" />
                    </div>
                    <div class="swiper-slide">
                        <img style="width: 100%; height: 405px" :src="banner2" />
                    </div>
                    <div class="swiper-slide">
                        <img style="width: 100%; height: 405px" :src="banner3" />
                    </div>
                </div>
            </div>
        </div>
    </div> -->
    <!--幻灯片大图结束-->
    <!-- 中间区域 -->
  <section class="zjcontent">
  <div class="zj_container">
    <div class="leftbox">
      <!-- 左侧文字内容 -->
      <div class="text-content">
        <h1>
          <span class="text-gradient">专业在线教育</span><br>
          成就更好的你
        </h1>
        <p>
          九皋教育汇聚行业顶尖师资，提供高质量的会计、金融等专业课程，
          灵活的学习方式，助您轻松掌握核心知识，实现职业进阶。
        </p>
        <div class="btn-group">
          <a href="#courses" class="btn-primary">
            <span>立即选课</span>
            <i class="fa fa-arrow-right ml-2"></i>
          </a>
          <a href="#" class="btn-secondary">
            <i class="fa fa-play-circle mr-2"></i>
            <span>观看演示</span>
          </a>
        </div>
      </div>
      
      <!-- 右侧图片 -->
      <div class="img-content">
        <div class="img-wrapper">
          <img src="https://picsum.photos/800/600?random=100" alt="在线学习">
          <!-- 装饰元素 -->
          <div class="decor decor-1"></div>
          <div class="decor decor-2"></div>
          
          <!-- 悬浮卡片 -->
          <div class="float-card card-1">
            <div class="card-contentimg">
              <div class="icon-box success">
                <img class="fa xfcard" src="../../assets/img/szicon.png"> 
              </div>
              <div class="text-box">
                <p class="card-title">灵活学习</p>
                <p class="card-desc">随时随地学习</p>
              </div>
            </div>
          </div>
          
          <div class="float-card card-2">
            <div class="card-contentimg">
              <div class="icon-box primary">
                 <img class="fa xfcard" src="../../assets/img/jbicon.png"> 
              </div>
              <div class="text-box">
                <p class="card-title">专业认证</p>
                <p class="card-desc">行业认可证书</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <!-- 背景装饰 -->
  <div class="bg-decor decor-right"></div>
  <div class="bg-decor decor-left"></div>
</section>

<!-- 课程中心 -->
<section id="courses" class="courses-section">
  <div class="courses-container">
    <!-- 标题区域 -->
    <div class="section-title">
      <h2>精选热门课程</h2>
      <p>
        我们提供全方位的专业课程体系，从基础入门到高级进阶，满足不同阶段的学习需求
      </p>
    </div>
    
    <!-- 课程分类标签 -->
    <div class="course-tabs">
      <button class="tab-btn active">全部课程</button>
      <button class="tab-btn">基础阶段</button>
      <button class="tab-btn">专业阶段</button>
      <!-- <button class="tab-btn">大综合</button> -->
      <!-- <button class="tab-btn">PC系列</button> -->
    </div>
    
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
      
      <!-- 课程卡片3 -->
      <div class="course-card">
        <div class="card-img-wrapper">
          <img src="../../assets/img_bak/m2gy.png" alt="M2 Finance（国语）">
          <!-- <div class="tag tag-primary">基础阶段</div> -->
        </div>
        <div class="card-content">
          <h3>M2 Management Accounting（国语）</h3>
          <p>
            基础金融课程，国语授课，系统讲解金融基础知识，适合金融入门学习
          </p>
          <div class="card-meta">
            <i class="fa fa-user-circle"></i>
            <span>王教授</span>
            <span class="divider">•</span>
            <i class="fa fa-clock-o"></i>
            <span>42课时</span>
          </div>
          <div class="card-footer">
            <span class="price">¥329</span>
            <a href="#" class="detail-btn">查看详情</a>
          </div>
        </div>
      </div>
      
      <!-- 课程卡片4 -->
      <div class="course-card">
        <div class="card-img-wrapper">
          <img src="../../assets/img_bak/m3gy.png" alt="M11 Advanced Accounting">
          <!-- <div class="tag tag-secondary">专业阶段</div> -->
          <!-- <div class="tag tag-accent">进阶</div> -->
        </div>
        <div class="card-content">
          <h3>M3 Business Economics (国语）</h3>
          <p>
            高级会计课程，深入讲解复杂会计实务，适合有基础的学员提升专业能力
          </p>
          <div class="card-meta">
            <i class="fa fa-user-circle"></i>
            <span>赵教授</span>
            <span class="divider">•</span>
            <i class="fa fa-clock-o"></i>
            <span>64课时</span>
          </div>
          <div class="card-footer">
            <span class="price">¥699</span>
            <a href="#" class="detail-btn">查看详情</a>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 查看更多按钮 -->
    <div class="more-btn-wrapper">
      <a href="#" class="more-btn">
        查看全部课程 <i class="fa fa-arrow-right"></i>
      </a>
    </div>
  </div>
</section>

    <div class="index">
        <!-- Featured Shop Item -->
        <div class="sf-section featured-shop-item section-padding-lg bg-white">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-6">
                        <div class="section-title text-center">
                            <h3>热门课程</h3>
                        </div>
                    </div>
                </div>
                <div class="row products-wrapper">


                    <!-- Single product -->
                    <div class="col-lg-3 col-md-4 col-sm-6 col-12" v-for="(item, index) in list1" :key="index">
                        <div class="product-item">
                            <div class="product-item-topside">
                                <div class="product-item-images">
                                    <img :src="'http://localhost:8088/OnlineLearning/' + item.cimage"
                                        style="width: 270px;height: 180px;"><img
                                        :src="'http://localhost:8088/OnlineLearning/' + item.cimage"
                                        style="width: 270px;height: 180px;">
                                </div>
                                <ul class="product-item-actions">

                                    <li>
                                        <a :href="'courseView?id=' + item.cid">
                                            <i class="ti ti-eye"></i>
                                        </a>
                                    </li>

                                </ul><span class="product-item-badge">Hot</span>
                            </div>
                            <div class="product-item-bottomside">

                                <h6>
                                    <a :href="'courseView?id=' + item.cid">{{ item.cname }}</a>
                                </h6><span class="pricebox">课时：{{ item.thours }}</span>
                            </div>
                        </div>
                    </div>
                    <!--// Single product -->


                </div>
            </div>
        </div>
        <!--// Featured Shop Item -->

        <!-- Featured Shop Item -->
        <div class="sf-section featured-shop-item section-padding-lg bg-white">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-6">
                        <div class="section-title text-center">
                            <h3>最新课程</h3>
                        </div>
                    </div>
                </div>
                <div class="row products-wrapper">


                    <!-- Single product -->
                    <div class="col-lg-3 col-md-4 col-sm-6 col-12" v-for="(item, index) in list2" :key="index">
                        <div class="product-item">
                            <div class="product-item-topside">
                                <div class="product-item-images">
                                    <img :src="'http://localhost:8088/OnlineLearning/' + item.cimage"
                                        style="width: 270px;height: 180px;"><img
                                        :src="'http://localhost:8088/OnlineLearning/' + item.cimage"
                                        style="width: 270px;height: 180px;">
                                </div>
                                <ul class="product-item-actions">

                                    <li>
                                        <a :href="'courseView?id=' + item.cid">
                                            <i class="ti ti-eye"></i>
                                        </a>
                                    </li>

                                </ul><span class="product-item-badge">New</span>
                            </div>
                            <div class="product-item-bottomside">

                                <h6>
                                    <a :href="'courseView?id=' + item.cid">{{ item.cname }}</a>
                                </h6><span class="pricebox">课时：{{ item.thours }}</span>
                            </div>
                        </div>
                    </div>
                    <!--// Single product -->


                </div>
            </div>
        </div>
        <!--// Featured Shop Item -->


        <!-- 平台优势 -->
        <section id="features" class="features-section">
        <div class="features-container">
            <!-- 标题区域 -->
            <div class="section-title">
            <h2>为什么选择我们</h2>
            <p>
                九皋教育凭借专业的教学体系和优质的服务，成为学员信赖的在线学习平台
            </p>
            </div>
            
            <!-- 优势卡片 -->
            <div class="features-grid">
            <!-- 优势1 -->
            <div class="feature-card">
                <div class="card-icon primary">
                <!-- <i class="fa fa-graduation-cap"></i> -->
                  <img class="fa cardtbixon" src="../../assets/img/bsmicon.png"> 
                </div>
                <h3>专业师资团队</h3>
                <p>
                汇聚行业资深讲师，平均10年以上教学经验，实战经验丰富，教学质量有保障
                </p>
            </div>
            
            <!-- 优势2 -->
            <div class="feature-card">
                <div class="card-icon accent">
                <!-- <i class="fa fa-laptop"></i> -->
                 <img class="fa cardtbixon" src="../../assets/img/bjbicon.png"> 
                </div>
                <h3>灵活学习方式</h3>
                <p>
                支持多终端学习，随时随地观看课程，可反复学习，根据自己的节奏掌握知识
                </p>
            </div>
            
            <!-- 优势3 -->
            <div class="feature-card">
                <div class="card-icon success">
                <!-- <i class="fa fa-book"></i> -->
                 <img class="fa cardtbixon" src="../../assets/img/bzicon.png"> 
                </div>
                <h3>精品课程体系</h3>
                <p>
                系统化课程设计，从基础到进阶，覆盖全知识点，配套习题和案例分析
                </p>
            </div>
            
            <!-- 优势4 -->
            <div class="feature-card">
                <div class="card-icon secondary">
                <!-- <i class="fa fa-comments"></i> -->
                 <img class="fa cardtbixon" src="../../assets/img/lticon.png"> 
                </div>
                <h3>贴心学习服务</h3>
                <p>
                专业助教答疑，学习社群交流，定期直播辅导，全程陪伴您的学习旅程
                </p>
            </div>
            </div>
            
            <!-- 数据展示 -->
            <!-- <div class="stats-grid">
            <div class="stat-item">
                <div class="counter" data-target="98">0</div>
                <p>学员通过率</p>
            </div>
            <div class="stat-item">
                <div class="counter" data-target="100">0</div>
                <p>课程更新率</p>
            </div>
            <div class="stat-item">
                <div class="counter" data-target="24">0</div>
                <p>小时在线答疑</p>
            </div>
            <div class="stat-item">
                <div class="counter" data-target="1000">0</div>
                <p>企业合作</p>
            </div>
            </div> -->
        </div>
        </section>

        <section id="news" class="news-section">
            <div class="news-container">
                <div class="section-title">
                <h2>最新资讯</h2>
                <p>
                    了解行业最新动态和平台公告，掌握学习先机
                </p>
                </div>
                
                <div class="news-grid">
                <div class="news-card">
                    <img src="https://picsum.photos/600/300?random=10" alt="课程更新">
                    <div class="card-content">
                    <div class="card-date">
                        <i class="fa fa-calendar"></i>
                        <span>2025-01-15</span>
                    </div>
                    <h3>2025年第一季度课程安排更新</h3>
                    <p>
                        根据教学计划调整，2025年第一季度的M1-M10基础阶段课程时间已更新，新增周末强化班，满足不同学员的学习需求...
                    </p>
                    <a href="#" class="read-more">
                        阅读更多 <i class="fa fa-angle-right"></i>
                    </a>
                    </div>
                </div>
                
                <div class="news-card">
                    <img src="https://picsum.photos/600/300?random=11" alt="新增课程">
                    <div class="card-content">
                    <div class="card-date">
                        <i class="fa fa-calendar"></i>
                        <span>2025-01-10</span>
                    </div>
                    <h3>新增PC LAW英语授课课程</h3>
                    <p>
                        应广大学员需求，我司新增PC LAW英语授课课程，由外籍专家授课，采用国际教材，即日起可报名，名额有限，先到先得...
                    </p>
                    <a href="#" class="read-more">
                        阅读更多 <i class="fa fa-angle-right"></i>
                    </a>
                    </div>
                </div>
                
                <div class="news-card">
                    <img src="https://picsum.photos/600/300?random=12" alt="教材更新">
                    <div class="card-content">
                    <div class="card-date">
                        <i class="fa fa-calendar"></i>
                        <span>2025-01-05</span>
                    </div>
                    <h3>专业阶段教材更新至2025版</h3>
                    <p>
                        专业阶段M11-M14课程教材已更新至2025版，新增最新会计准则和实务案例，所有学员可在个人中心下载电子版教材...
                    </p>
                    <a href="#" class="read-more">
                        阅读更多 <i class="fa fa-angle-right"></i>
                    </a>
                    </div>
                </div>
                </div>
                
                <div class="more-btn-wrapper">
                <a href="#" class="more-btn">
                    查看全部资讯 <i class="fa fa-arrow-right"></i>
                </a>
                </div>
            </div>
            </section>

        <div class="sf-section blog-area bg-white section-padding-lg">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-6">
                        <div class="section-title text-center">

                            <h3>通知公告</h3>
                        </div>
                    </div>
                </div>

                <div class="news-section">

                    <div class="news-card" v-for="(item, index) in list3" :key="index">

                        <div class="content">
                            <h3>{{ item.title }}</h3>
                            <p>{{ item.content.length > 70 ? item.content.substring(0, 70) : item.content }}</p>
                            <p>发布时间: {{ item.publishtime }}</p>
                            <a :href="'notificationsView?id=' + item.annid" class="read-more">阅读全文</a>
                        </div>
                    </div>


                </div>


            </div>
        </div>



    </div>
</template>
<script>
import request, { base } from "../../../utils/http";
import Swiper from "swiper";
import "swiper/dist/css/swiper.min.css";
import "swiper/dist/js/swiper.min";

export default {
    name: "Default",
    data() {
        return {
            banner1: require("@/assets/images/1.jpg"),
            banner2: require("@/assets/images/2.jpg"),
            banner3: require("@/assets/images/3.jpg"),
            list1: "",
            list2: "",
            list3: "",

        };
    },
    mounted() {
        new Swiper(".swiper-container", {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: 3000,
        });
    },
    created() {
        this.getlist1();
        this.getlist2();
        this.getlist3();

    },
    methods: {

        // 获取热门课程
        getlist1() {
            let para = {
                sort: " ctotal desc,"
            };
            this.listLoading = true;
            let url = base + "/course/list?currentPage=1&pageSize=8";
            request.post(url, para).then((res) => {
                this.list1 = res.resdata;
                this.listLoading = false;
            });
        },

        // 获取最新课程
        getlist2() {
            let para = {};
            this.listLoading = true;
            let url = base + "/course/list?currentPage=1&pageSize=8";
            request.post(url, para).then((res) => {
                this.list2 = res.resdata;
                this.listLoading = false;
            });
        },

        // 获取通知公告
        getlist3() {
            let para = {};
            this.listLoading = true;
            let url = base + "/notifications/list?currentPage=1&pageSize=9";
            request.post(url, para).then((res) => {
                this.list3 = res.resdata;
                this.listLoading = false;
            });
        },

    },
};
</script>

<style>
.zjcontent{
  /* relative：相对定位 */
  position: relative;
  /* overflow-hidden：溢出隐藏 */
  overflow: hidden;
  /* bg-gradient-to-br：从左上到右下的渐变 */
    background: linear-gradient(to bottom right, #eff2fb, #e6ecf8);
  padding-top: 4rem;
  padding-bottom: 4rem;
}
.zj_container { 
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}
.leftbox {
  /* flex：启用弹性布局 */
  display: flex;
  /* flex-col：默认垂直列布局 */
  flex-direction: column;
  /* items-center：子元素垂直居中（flex-col 下）/ 水平居中（flex-row 下） */
  align-items: center;
  /* gap-12：子元素间距 3rem（12 * 0.25rem） */
  gap: 3rem;
}

/* 容器整体 */
.zjcontent {
  position: relative;       /* 承载绝对定位的背景装饰 */
  overflow: hidden;         /* 隐藏溢出的模糊装饰 */
}

.zj_container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  /* Tailwind container 响应式最大宽度（可选） */
  @media (min-width: 640px) { max-width: 640px; }
  @media (min-width: 768px) { max-width: 768px; }
  @media (min-width: 1024px) { max-width: 1024px; }
  @media (min-width: 1280px) { max-width: 1280px; }
}

/* 左右布局容器 */
.leftbox {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem; /* gap-12 */
  /* 大屏切换为水平布局 */
  @media (min-width: 1024px) {
    flex-direction: row;
  }
}

/* 左侧文字内容 */
.text-content {
  width: 100%;
  @media (min-width: 1024px) {
    width: 50%; /* lg:w-1/2 */
  }
  margin-bottom: 1.5rem; /* space-y-6 拆分为子元素间距，这里先给底部间距 */
}

.text-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem); /* text-[clamp(2.5rem,5vw,4rem)] */
  font-weight: 700; /* font-bold */
  line-height: 1.2; /* leading-tight */
  margin: 0 0 1.5rem 0;
}

.text-gradient {
  /* 渐变文字（模拟 text-gradient） */
  background: linear-gradient(to right, #3b82f6,#4ab9ec);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.text-content p {
  font-size: 1.25rem; /* text-xl */
  color: var(--gray-700); /* text-gray-700 */
  line-height: 1.6; /* leading-relaxed */
  margin: 0 0 1.5rem 0;
}

/* 按钮组 */
.btn-group {
  display: flex;
  flex-wrap: wrap; /* flex-wrap */
  gap: 1rem; /* gap-4 */
}

/* 主按钮 */
.btn-primary {
  padding: 0.75rem 2rem; /* px-8 py-3 */
   background: linear-gradient(to bottom right, #435ee9, #4043d0);
  color: #ffffff; /* text-white */
  border-radius: 0.5rem; /* rounded-lg */
  font-weight: 600; /* font-semibold */
  box-shadow:0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1); /* shadow-lg */
  transition: all 0.3s ease; /* transition-all duration-300 */
  display: flex;
  align-items: center;
  text-decoration: none; /* 移除链接下划线 */
}

.btn-primary:hover {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1); /* hover:shadow-xl */
  transform: translateY(-2px); /* 轻微上浮（增强交互） */
}

.btn-primary .fa-arrow-right {
  margin-left: 0.5rem; /* ml-2 */
}

/* 次要按钮 */
.btn-secondary {
  padding: 0.75rem 2rem; /* px-8 py-3 */
  border: 1px solid #4144d3 !important; 
  color: #4144d3 !important; 
  border-radius: 0.5rem; /* rounded-lg */
  font-weight: 600; /* font-semibold */
  transition: all 0.3s ease; /* transition-all duration-300 */
  display: flex;
  align-items: center;
  text-decoration: none; /* 移除链接下划线 */
  background: transparent;
}

.btn-secondary:hover {
  background-color: rgba(59, 130, 246, 0.05); /* hover:bg-primary/5 */
}

.btn-secondary .fa-play-circle {
  margin-right: 0.5rem; /* mr-2 */
}

/* 右侧图片内容 */
.img-content {
  width: 100%;
  @media (min-width: 1024px) {
    width: 50%; 
  }
  position: relative; 
}

.img-wrapper {
  position: relative; 
  animation: float 3s ease-in-out infinite; 
}

.img-wrapper img {
  border-radius: 1rem;
  box-shadow: var(--shadow-2xl);
  width: 100%;
  height: auto;
}

/* 图片装饰元素 */
.decor {
  position: absolute;
  border-radius: 50%;
  filter: blur(2rem); 
  z-index: -1; 
}

.decor-1 {
  top: -1.5rem; 
  right: -1.5rem; 
  width: 6rem; 
  height: 6rem; 
  background-color: rgba(236, 72, 153, 0.2); 
}

.decor-2 {
  bottom: -2rem; /* -bottom-8 */
  left: -2rem; /* -left-8 */
  width: 8rem; /* w-32 */
  height: 8rem; /* h-32 */
  background-color: rgba(59, 130, 246, 0.2); /* bg-primary/20 */
}

/* 悬浮卡片通用样式 */
.float-card {
  position: absolute;
  background-color: #ffffff; /* bg-white */
  border-radius: 0.5rem; /* rounded-xl */
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  padding: 1rem; /* p-4 */
  max-width: 180px; /* max-w-[180px] */
  transition: all 0.3s ease; /* card-hover 交互 */
}

.float-card:hover {
  transform: translateY(-5px); /* card-hover 上浮效果 */
  box-shadow: var(--shadow-2xl);
}

.card-contentimg{
  display: flex;
  align-items: center;
  gap: 0.75rem; /* space-x-3 */
}

.icon-box {
  width: 2.5rem; /* w-10 */
  height: 2.5rem; /* h-10 */
  border-radius: 50%; /* rounded-full */
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-box.success {
  background-color: rgba(16, 185, 129, 0.2); /* bg-success/20 */
  color:#10b981; 
}

.icon-box.primary {
  background-color: rgba(59, 130, 246, 0.2); /* bg-primary/20 */
  color:#3b82f6;
}

.card-title {
  font-weight: 600; /* font-semibold */
  margin: 0;
  font-size: 0.875rem;
}

.card-desc {
  font-size: 0.75rem; 
  color:#374151;
  margin: 0;
}

/* 卡片定位 */
.card-1 {
  top: 25%; /* top-1/4 */
  right: -2.5rem; /* -right-10 */
}

.card-2 {
  bottom: 25%; 
  left: -2.5rem; 
}

/* 背景装饰 */
.bg-decor {
  position: absolute;
  border-radius: 100px; 
  filter: blur(3rem); 
  z-index: -1; 
}

.decor-right {
  top: 0;
  right: 0;
  width: 50%;
  height: 100%; 
  background-color: rgba(59, 130, 246, 0.05); 
  border-bottom-left-radius: 100px;
}

.decor-left {
  bottom: 0;
  left: 0;
  width: 33.333%;
  height: 50%; 
  background-color: rgba(236, 72, 153, 0.05);
  border-top-right-radius: 100px; 
}

/* 浮动动画（animate-float） */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

/* 课程板块整体 */
.courses-section {
  padding-top: 4rem;        /* py-16 = 4rem */
  padding-bottom: 5rem;     /* md:py-20 = 5rem */
}

/* 容器样式（对应 container mx-auto px-4） */
.courses-container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  
  /* 响应式最大宽度（Tailwind 标准断点） */
  @media (min-width: 640px) { max-width: 640px; }
  @media (min-width: 768px) { max-width: 768px; }
  @media (min-width: 1024px) { max-width: 1024px; }
  @media (min-width: 1280px) { max-width: 1280px; }
  @media (min-width: 1536px) { max-width: 1536px; }
}

/* 标题区域 */
.section-title {
  text-align: center;       /* text-center */
  max-width: 48rem;         /* max-w-3xl = 48rem */
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;      /* mb-16 = 4rem */
}

.section-title h2 {
  font-size: clamp(1.8rem, 3vw, 2.5rem); /* text-[clamp(1.8rem,3vw,2.5rem)] */
  font-weight: 700;         /* font-bold */
  margin-bottom: 1rem;      /* mb-4 = 1rem */
  color: #111827;           /* 默认文字色 */
}

.section-title p {
  color:  #4b5563; 
  font-size: 1.125rem;      /* text-lg = 1.125rem */
  line-height: 1.6;
  margin: 0;
}

/* 课程分类标签 */
.course-tabs {
  display: flex;            /* flex */
  flex-wrap: wrap;          /* flex-wrap */
  justify-content: center;  /* justify-center */
  gap: 0.75rem;             /* gap-3 = 0.75rem */
  margin-bottom: 2.5rem;    /* mb-10 = 2.5rem */
}

.tab-btn {
  padding: 0.5rem 1.5rem;   /* px-6 py-2 = 1.5rem 0.5rem */
  border-radius: 9999px;    /* rounded-full */
  font-weight: 500;         /* font-medium */
  border: none;
  cursor: pointer;
  transition:  color 0.3s ease, background-color 0.3s ease;
  
  /* 默认标签样式 */
  background-color: #ffffff;
  color:  #4b5563; 
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.tab-btn:hover {
  background-color: #f3f4f6; 
}

/* 激活态标签（全部课程） */
.tab-btn.active {
  background-color: #3b82f6; 
  color:  #ffffff;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

/* 课程卡片网格 */
.course-grid {
  display: grid;
  grid-template-columns: 1fr;                  /* grid-cols-1 */
  gap: 2rem;                                   /* gap-8 = 2rem */
  
  /* 响应式网格布局 */
  @media (min-width: 640px) {                  /* sm:grid-cols-2 */
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {                 /* lg:grid-cols-3 */
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1280px) {                 /* xl:grid-cols-4 */
    grid-template-columns: repeat(4, 1fr);
  }
}

/* 课程卡片 */
.course-card {
  background-color: #ffffff;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow:0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.course-card:hover {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transform: translateY(-4px);
}

/* 卡片图片区域 */
.card-img-wrapper {
  position: relative;
}

.card-img-wrapper img {
  width: 100%; 
  /* height: 14rem;  */
  object-fit: cover;
}

/* 标签通用样式 */
.tag {
  position: absolute;
  top: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500; 
  color:  #ffffff;
}

.tag-primary {
  left: 1rem;
  background-color: #3b82f6; 
}

.tag-accent {
  right: 1rem;
  background-color: #ec4899;
}

.tag-secondary {
  right: 1rem; 
  background-color: #6366f1;
}

/* 卡片内容区域 */
.card-content {
  padding: 0.5rem !important;
  display: flex;
  flex-direction: column;
  gap:.5rem;
}

.card-content h3 {
  font-size: 14px;
  font-weight: 700;
  margin: 0;
  color: #111827;
}

.card-content p {
  color:  #4b5563; 
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 卡片元信息（讲师/课时） */
.card-meta {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  color: #6b7280; 
  gap: 0.5rem; 
}

.card-meta .divider {
  margin: 0 0.75rem;
}

/* 卡片底部（价格/按钮） */
.card-footer {
  display: flex;
  justify-content: space-between;              
  align-items: center;                         
  padding-top: 0.5rem;                         
  border-top: 1px solid  transparent !important;
  margin-top: 0.5rem;
  background: transparent !important;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color:#3b82f6; 
}

.detail-btn {
  padding: 0.5rem 1rem;
  background-color: rgba(59, 130, 246, 0.1);  
  color: #3b82f6; 
  border-radius: 0.5rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s ease, background-color 0.3s ease;
}

.detail-btn:hover {
  background-color: rgba(59, 130, 246, 0.2);
}

/* 查看更多按钮 */
.more-btn-wrapper {
  text-align: center;
  margin-top: 3rem;
}

.more-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background-color: #ffffff;
  border: 1px solid #3b82f6; 
  color: #3b82f6; 
  border-radius: 0.5rem; 
  font-weight: 600;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  text-decoration: none;
  transition: all 0.3s ease;
}

.more-btn:hover {
  background-color: rgba(59, 130, 246, 0.05);
  transform: translateY(-2px);
}

.more-btn i {
  margin-left: 0.5rem;
}


.features-section {
  padding-top: 4rem;
  padding-bottom: 5rem;
  background: linear-gradient(to bottom right, 
    #eef1fa, 
    #eef3f9
  );
  position: relative;
  overflow: hidden;
}

.features-container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  
  @media (min-width: 640px) { max-width: 640px; }
  @media (min-width: 768px) { max-width: 768px; }
  @media (min-width: 1024px) { max-width: 1024px; }
  @media (min-width: 1280px) { max-width: 1280px; }
  @media (min-width: 1536px) { max-width: 1536px; }
}

.section-title {
  text-align: center;
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;
}

.section-title h2 {
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 700;
  margin-bottom: 1rem;
  color: #111827;
}

.section-title p {
  color:  #4b5563; 
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 0;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.feature-card {
  background-color:  #ffffff;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.feature-card:hover {
  box-shadow:  0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transform: translateY(-4px);
}

.card-icon {
  width: 4rem;
  height: 4rem;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 1.875rem;
}

.card-icon.primary {
  background-color: rgba(59, 130, 246, 0.1);
  color: #3b82f6; 
}

.card-icon.accent {
  background-color:#edf4fe;
  color: #ec4899;
}

.card-icon.success {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--success);
}

.card-icon.secondary {
  background-color: rgba(99, 102, 241, 0.1);
  color:  #6366f1;
}

.feature-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #111827;
  margin-top: 0;
}

.feature-card p {
  color:  #4b5563; 
  line-height: 1.6;
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 4rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.stat-item {
  text-align: center;
}

.counter {
  font-size: 2.5rem;
  font-weight: 700;
  color: #3b82f6; 
  margin-bottom: 0.5rem;
  line-height: 1.2;
}

.stat-item p {
  color:  #4b5563; 
  font-weight: 500;
  margin: 0;
  font-size: 1rem;
}

.news-section {
  padding-top: 4rem;
  padding-bottom: 5rem;
}

.news-container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  
  @media (min-width: 640px) { max-width: 640px; }
  @media (min-width: 768px) { max-width: 768px; }
  @media (min-width: 1024px) { max-width: 1024px; }
  @media (min-width: 1280px) { max-width: 1280px; }
  @media (min-width: 1536px) { max-width: 1536px; }
}

.section-title {
  text-align: center;
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 4rem;
}

.section-title h2 {
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 700;
  margin-bottom: 1rem;
  color: #111827;
}

.section-title p {
  color:  #4b5563; 
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 0;
}

.news-grid {

  display: flex;
  grid-template-columns: 1fr;
  gap: 2rem;
  
}

.news-card {
  background-color: #ffffff;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow:0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.news-card:hover {
  box-shadow:  0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transform: translateY(-4px);
}

.news-card img {
  width: 100%;
  height: 12rem;
  object-fit: cover;
}

.card-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.card-date {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  color: #6b7280; 
  gap: 0.5rem;
}

.news-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

.news-card p {
  color:  #4b5563; 
  line-height: 1.6;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
  display: inline-block;
  color: #3b82f6; 
  font-weight: 500;
  text-decoration: none;
  transition:  color 0.3s ease, background-color 0.3s ease;
}

.read-more i {
  margin-left: 0.25rem;
}

.read-more:hover {
  color:  #6366f1;
}

.more-btn-wrapper {
  text-align: center;
  margin-top: 3rem;
}

.more-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background-color:  #ffffff;
  border: 1px solid #3b82f6; 
  color: #3b82f6; 
  border-radius: 0.5rem;
  font-weight: 600;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  text-decoration: none;
  transition: all 0.3s ease;
}

.more-btn:hover {
  background-color: rgba(59, 130, 246, 0.05);
  transform: translateY(-2px);
}

.more-btn i {
  margin-left: 0.5rem;
}
.xfcard{
    width: 15px !important;
    height: 15px !important;
}
.cardtbixon{
     width: 30px !important;
    height: 30px !important;
}
</style>
