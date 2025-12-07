<template>
    <!-- <footer class="footer-area">-->
        <!-- Footer Bottom Area -->
        <!-- <div class="footer-bottom-area bg-dark">
            <div class="container">
                <div class="footer-copyright-area">
                    <p>Copyright © 在线学习平台. All Right Reserved.</p>
                    <p>
                        <a href="/login">管理入口</a>
                    </p>
                </div>
            </div>
        </div> -->
        <!--// Footer Bottom Area -->

        <!-- Back to Top Button -->
        <!-- <div class="back-to-top" v-show="showBackToTop" @click="scrollToTop">
            <i class="el-icon-top"></i>
        </div>
    </footer> -->

    <footer class="footer">
  <div class="footer-container">
    <div class="footer-grid">
      <!-- 关于我们 -->
      <div class="footer-col">
        <h3>关于九皋教育</h3>
        <p>
          九皋教育是专业的在线教育平台，专注于提供高质量的会计、金融等专业课程，助力学员提升专业技能，实现职业发展。
        </p>
        <!-- <div class="social-links">
          <a href="#"><i class="fa fa-weixin"></i></a>
          <a href="#"><i class="fa fa-weibo"></i></a>
          <a href="#"><i class="fa fa-linkedin"></i></a>
        </div> -->
        <div class="container">
            <div class="footer-copyright-area">
                <p>
                    <a href="/login">管理入口</a>
                </p>
            </div>
        </div>
      </div>
      
      <!-- 快速链接 -->
      <div class="footer-col">
        <h3>快速链接</h3>
        <ul class="link-list">
          <li><a href="#">首页</a></li>
          <li><a href="#courses">课程中心</a></li>
          <li><a href="#features">平台优势</a></li>
          <li><a href="#news">最新资讯</a></li>
          <li><a href="#contact">联系我们</a></li>
        </ul>
      </div>
      
      <!-- 课程分类 -->
      <div class="footer-col">
        <h3>课程分类</h3>
        <ul class="link-list">
          <li><a href="#">基础阶段 (M1-M10)</a></li>
          <li><a href="#">专业阶段 (M11-M14)</a></li>
          <li><a href="#">大综合</a></li>
          <li><a href="#">PC LAW</a></li>
          <li><a href="#">PC-BA / PC TAX</a></li>
        </ul>
      </div>
      
      <!-- 联系方式 -->
      <div class="footer-col">
        <h3>联系方式</h3>
        <ul class="contact-list">
          <li>
            <i class="fa fa-map-marker"></i>
            <span>北京市海淀区中关村南大街5号</span>
          </li>
          <li>
            <i class="fa fa-phone"></i>
            <span>400-123-4567</span>
          </li>
          <li>
            <i class="fa fa-envelope"></i>
            <span>contact@jiujiao.com</span>
          </li>
          <li>
            <i class="fa fa-clock-o"></i>
            <span>周一至周日 9:00-21:00</span>
          </li>
        </ul>
      </div>
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      <p>© 2025 九皋教育 All Rights Reserved. 京ICP备12345678号</p>
    </div>
  </div>
</footer>
</template>

<script>
export default {
    name: "Foot",
    data() {
        return {
            showBackToTop: false
        };
    },
    mounted() {
        window.addEventListener('scroll', this.handleScroll);
    },
    unmounted() {
        window.removeEventListener('scroll', this.handleScroll);
    },
    methods: {
        handleScroll() {
            this.showBackToTop = window.scrollY > 300;
        },
        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    },
};
</script>

<style>
.back-to-top {
    position: fixed;
    right: 20px;
    bottom: 20px;
    width: 40px;
    height: 40px;
    background-color: #409EFF;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
    z-index: 999;
}

.back-to-top:hover {
    background-color: #66b1ff;
    transform: translateY(-3px);
}

.back-to-top i {
    font-size: 20px;
}

.footer {
  background-color: #111827;
  color:  #ffffff;
  padding-top: 3rem;
  padding-bottom: 4rem;
}

.footer-container {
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

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.footer-col h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  margin-top: 0;
  color: #ffffff;
}

.footer-col p {
  color:  #9ca3af;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  margin-top: 0;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-links a {
  color:  #9ca3af;
  font-size: 1.25rem;
  transition: color 0.3s ease, background-color 0.3s ease;
  text-decoration: none;
}

.social-links a:hover {
  color:  #ffffff;
}

.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.link-list a {
  color:  #9ca3af;
  text-decoration: none;
  transition: color 0.3s ease, background-color 0.3s ease;
}

.link-list a:hover {
  color:  #ffffff;
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-list li {
  display: flex;
  align-items: flex-start;
  color: #9ca3af;
}

.contact-list li i {
  color:  #3b82f6;
  margin-right: 0.75rem;
  margin-top: 0.25rem;
  flex-shrink: 0;
}

.contact-list li span {
  line-height: 1.6;
}

.copyright {
  padding-top: 2rem;
  border-top: 1px solid  #1f2937;
  text-align: center;
  color:  #6b7280;
}

.copyright p {
  margin: 0;
  font-size: 0.875rem;
}
</style>
