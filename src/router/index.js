import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login'),
    meta: {
      requireAuth: false
    }
  },

  {
    path: '/main',
    name: 'Main',
    component: () => import('../views/Main'),
    redirect: "/home",
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('../views/admin/Home'),
        meta: {
          requireAuth: true, title: '首页'
        }

      },

      {
        path: '/teachingvideosAdd',
        name: 'TeachingvideosAdd',
        component: () => import('../views/admin/teachingvideos/TeachingvideosAdd'),
        meta: { requiresAuth: true, title: '教学视频添加' }
      },
      {
        path: '/teachingvideosEdit',
        name: 'TeachingvideosEdit',
        component: () => import('../views/admin/teachingvideos/TeachingvideosEdit'),
        meta: { requiresAuth: true, title: '教学视频修改' }
      },
      {
        path: '/teachingvideosManage',
        name: 'TeachingvideosManage',
        component: () => import('../views/admin/teachingvideos/TeachingvideosManage'),
        meta: { requiresAuth: true, title: '教学视频管理' }
      },
      {
        path: '/teachingvideosManage2',
        name: 'TeachingvideosManage2',
        component: () => import('../views/admin/teachingvideos/TeachingvideosManage2'),
        meta: { requiresAuth: true, title: '教学视频列表' }
      },
      {
        path: '/teachingvideosDetail',
        name: 'TeachingvideosDetail',
        component: () => import('../views/admin/teachingvideos/TeachingvideosDetail'),
        meta: { requiresAuth: true, title: '教学视频详情' }
      },
      {
        path: '/teachersAdd',
        name: 'TeachersAdd',
        component: () => import('../views/admin/teachers/TeachersAdd'),
        meta: { requiresAuth: true, title: '教师添加' }
      },
      {
        path: '/teachersEdit',
        name: 'TeachersEdit',
        component: () => import('../views/admin/teachers/TeachersEdit'),
        meta: { requiresAuth: true, title: '教师修改' }
      },
      {
        path: '/teachersManage',
        name: 'TeachersManage',
        component: () => import('../views/admin/teachers/TeachersManage'),
        meta: { requiresAuth: true, title: '教师管理' }
      },
      {
        path: '/teachersDetail',
        name: 'TeachersDetail',
        component: () => import('../views/admin/teachers/TeachersDetail'),
        meta: { requiresAuth: true, title: '教师详情' }
      },
      {
        path: '/teachersInfo',
        name: 'TeachersInfo',
        component: () => import('../views/admin/teachers/TeachersInfo'),
        meta: { requiresAuth: true, title: '修改个人信息' }
      },
      {
        path: '/studentsAdd',
        name: 'StudentsAdd',
        component: () => import('../views/admin/students/StudentsAdd'),
        meta: { requiresAuth: true, title: '学生添加' }
      },
      {
        path: '/studentsEdit',
        name: 'StudentsEdit',
        component: () => import('../views/admin/students/StudentsEdit'),
        meta: { requiresAuth: true, title: '学生修改' }
      },
      {
        path: '/studentsManage',
        name: 'StudentsManage',
        component: () => import('../views/admin/students/StudentsManage'),
        meta: { requiresAuth: true, title: '学生管理' }
      },
      {
        path: '/studentsDetail',
        name: 'StudentsDetail',
        component: () => import('../views/admin/students/StudentsDetail'),
        meta: { requiresAuth: true, title: '学生详情' }
      },
      {
        path: '/questionsAdd',
        name: 'QuestionsAdd',
        component: () => import('../views/admin/questions/QuestionsAdd'),
        meta: { requiresAuth: true, title: '试题添加' }
      },
      {
        path: '/questionsEdit',
        name: 'QuestionsEdit',
        component: () => import('../views/admin/questions/QuestionsEdit'),
        meta: { requiresAuth: true, title: '试题修改' }
      },
      {
        path: '/questionsManage',
        name: 'QuestionsManage',
        component: () => import('../views/admin/questions/QuestionsManage'),
        meta: { requiresAuth: true, title: '试题管理' }
      },
      {
        path: '/questionsManage2',
        name: 'QuestionsManage2',
        component: () => import('../views/admin/questions/QuestionsManage2'),
        meta: { requiresAuth: true, title: '试题列表' }
      },
      {
        path: '/questionsDetail',
        name: 'QuestionsDetail',
        component: () => import('../views/admin/questions/QuestionsDetail'),
        meta: { requiresAuth: true, title: '试题详情' }
      },
      {
        path: '/coursecategoriesAdd',
        name: 'CoursecategoriesAdd',
        component: () => import('../views/admin/coursecategories/CoursecategoriesAdd'),
        meta: { requiresAuth: true, title: '课程分类添加' }
      },
      {
        path: '/coursecategoriesEdit',
        name: 'CoursecategoriesEdit',
        component: () => import('../views/admin/coursecategories/CoursecategoriesEdit'),
        meta: { requiresAuth: true, title: '课程分类修改' }
      },
      {
        path: '/coursecategoriesManage',
        name: 'CoursecategoriesManage',
        component: () => import('../views/admin/coursecategories/CoursecategoriesManage'),
        meta: { requiresAuth: true, title: '课程分类管理' }
      },
      {
        path: '/testrecordsManage',
        name: 'TestrecordsManage',
        component: () => import('../views/admin/testrecords/TestrecordsManage'),
        meta: { requiresAuth: true, title: '测试记录管理' }
      },
      {
        path: '/testrecordsManage2',
        name: 'TestrecordsManage2',
        component: () => import('../views/admin/testrecords/TestrecordsManage2'),
        meta: { requiresAuth: true, title: '测试记录列表' }
      },
      {
        path: '/testrecordsDetail',
        name: 'TestrecordsDetail',
        component: () => import('../views/admin/testrecords/TestrecordsDetail'),
        meta: { requiresAuth: true, title: '测试记录详情' }
      },
      {
        path: '/courseAdd',
        name: 'CourseAdd',
        component: () => import('../views/admin/course/CourseAdd'),
        meta: { requiresAuth: true, title: '课程添加' }
      },
      {
        path: '/courseEdit',
        name: 'CourseEdit',
        component: () => import('../views/admin/course/CourseEdit'),
        meta: { requiresAuth: true, title: '课程修改' }
      },
      {
        path: '/courseManage',
        name: 'CourseManage',
        component: () => import('../views/admin/course/CourseManage'),
        meta: { requiresAuth: true, title: '课程管理' }
      },
      {
        path: '/courseManage2',
        name: 'CourseManage2',
        component: () => import('../views/admin/course/CourseManage2'),
        meta: { requiresAuth: true, title: '课程列表' }
      },
      {
        path: '/courseDetail',
        name: 'CourseDetail',
        component: () => import('../views/admin/course/CourseDetail'),
        meta: { requiresAuth: true, title: '课程详情' }
      },
      {
        path: '/coursemessageManage',
        name: 'CoursemessageManage',
        component: () => import('../views/admin/coursemessage/CoursemessageManage'),
        meta: { requiresAuth: true, title: '互动讨论管理' }
      },
      {
        path: '/coursemessageManage2',
        name: 'CoursemessageManage2',
        component: () => import('../views/admin/coursemessage/CoursemessageManage2'),
        meta: { requiresAuth: true, title: '互动讨论列表' }
      },
      {
        path: '/coursemessageDetail',
        name: 'CoursemessageDetail',
        component: () => import('../views/admin/coursemessage/CoursemessageDetail'),
        meta: { requiresAuth: true, title: '互动讨论详情' }
      },
      {
        path: '/notificationsAdd',
        name: 'NotificationsAdd',
        component: () => import('../views/admin/notifications/NotificationsAdd'),
        meta: { requiresAuth: true, title: '通知公告添加' }
      },
      {
        path: '/notificationsEdit',
        name: 'NotificationsEdit',
        component: () => import('../views/admin/notifications/NotificationsEdit'),
        meta: { requiresAuth: true, title: '通知公告修改' }
      },
      {
        path: '/notificationsManage',
        name: 'NotificationsManage',
        component: () => import('../views/admin/notifications/NotificationsManage'),
        meta: { requiresAuth: true, title: '通知公告管理' }
      },
      {
        path: '/notificationsDetail',
        name: 'NotificationsDetail',
        component: () => import('../views/admin/notifications/NotificationsDetail'),
        meta: { requiresAuth: true, title: '通知公告详情' }
      },
      {
        path: '/teachingmaterialsAdd',
        name: 'TeachingmaterialsAdd',
        component: () => import('../views/admin/teachingmaterials/TeachingmaterialsAdd'),
        meta: { requiresAuth: true, title: '教学课件添加' }
      },
      {
        path: '/teachingmaterialsEdit',
        name: 'TeachingmaterialsEdit',
        component: () => import('../views/admin/teachingmaterials/TeachingmaterialsEdit'),
        meta: { requiresAuth: true, title: '教学课件修改' }
      },
      {
        path: '/teachingmaterialsManage',
        name: 'TeachingmaterialsManage',
        component: () => import('../views/admin/teachingmaterials/TeachingmaterialsManage'),
        meta: { requiresAuth: true, title: '教学课件管理' }
      },
      {
        path: '/teachingmaterialsManage2',
        name: 'TeachingmaterialsManage2',
        component: () => import('../views/admin/teachingmaterials/TeachingmaterialsManage2'),
        meta: { requiresAuth: true, title: '教学课件列表' }
      },
      {
        path: '/teachingmaterialsDetail',
        name: 'TeachingmaterialsDetail',
        component: () => import('../views/admin/teachingmaterials/TeachingmaterialsDetail'),
        meta: { requiresAuth: true, title: '教学课件详情' }
      },

      {
        path: '/password',
        name: 'Password',
        component: () => import('../views/admin/system/Password'),
        meta: {
          requireAuth: true, title: '修改密码'
        }
      },
    ]
  },

  {
    path: '/',
    name: '/',
    component: () => import('../views/Index'),
    redirect: "/default",
    children: [
      {
        path: '/default',
        name: 'Default',
        component: () => import('../views/web/Default'),
      },
    ]
  },
  {
    path: '/index',
    name: 'Index',
    component: () => import('../views/Index'),
    redirect: "/default",
    children: [
      {
        path: '/default',
        name: 'Default',
        component: () => import('../views/web/Default'),
      },
    ]
  },

  {
    path: '/web',
    name: 'web',
    component: () => import('../views/web/Leftnav'),
    children: [

      {
        path: '/reg',
        name: 'reg',
        component: () => import('../views/web/reg'),
        meta: {
          title: '学生注册',
        }
      },

      {
        path: '/slogin',
        name: 'Slogin',
        component: () => import('../views/web/Slogin'),
        meta: {
          title: '学生登录',
        }
      },

      {
        path: '/notificationslist',
        name: 'NotificationsList',
        component: () => import('../views/web/NotificationsList'),
        meta: {
          title: '通知公告',
        }
      },



      {
        path: '/courselist',
        name: 'CourseList',
        component: () => import('../views/web/CourseList'),
        meta: {
          title: '课程中心',
        }
      },

      {
        path: '/notificationsview',
        name: 'NotificationsView',
        component: () => import('../views/web/NotificationsView'),
        meta: {
          title: '通知公告详情',
        }
      },



      {
        path: '/courseview',
        name: 'CourseView',
        component: () => import('../views/web/CourseView'),
        meta: {
          title: '课程详情',
        }
      },


    ]
  },

  {
    path: '/menunav',
    name: 'Menunav',
    component: () => import('../views/web/Menunav'),
    children: [

      {
        path: '/student',
        name: 'Student',
        component: () => import('../views/web/Student'),
        meta: {
          title: '欢迎页面',
        }
      },

      {
        path: '/info',
        name: 'info',
        component: () => import('../views/web/info'),
        meta: {
          title: '修改个人信息',
        }
      },

      {
        path: '/spassword',
        name: 'Spassword',
        component: () => import('../views/web/Spassword'),
        meta: {
          title: '修改登录密码',
        }
      },

      {
        path: '/testrecords_manage',
        name: 'Testrecords_Manage',
        component: () => import('../views/web/Testrecords_Manage'),
        meta: {
          title: '我的测试记录',
        }
      },

      {
        path: '/favorites_manage',
        name: 'Favorites_Manage',
        component: () => import('../views/web/Favorites_Manage'),
        meta: {
          title: '我的收藏',
        }
      },

      {
        path: '/coursemessage_manage',
        name: 'Coursemessage_Manage',
        component: () => import('../views/web/Coursemessage_Manage'),
        meta: {
          title: '我的互动讨论',
        }
      },

      {
        path: '/coursemessage_show',
        name: 'Coursemessage_Show',
        component: () => import('../views/web/Coursemessage_Show'),
        meta: {
          title: '互动讨论详情',
        }
      },



    ]
  },

]



const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})



router.beforeEach((to, from, next) => {
  if (to.path == '/') {
    sessionStorage.removeItem('userLname');
    sessionStorage.removeItem('role');
  }
  let currentUser = sessionStorage.getItem('userLname');
  console.log(to + "  to.meta.requireAuth");

  if (to.meta.requireAuth) {
    if (!currentUser && to.path != '/login') {
      next({ path: '/login' });
    } else {
      next();
    }
  } else {

    next();
  }
})

export default router


