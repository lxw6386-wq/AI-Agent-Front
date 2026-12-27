import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DefaultView from '@/views/layout/DefaultView.vue'
import BlankSpaceView from '@/views/layout/BlankSpaceView.vue'
import { isLogin } from '@/utils/auth.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path:'/',
    component:DefaultView,
    children:[{
      path:'',
      redirect:'home'
    },{
      path:'home',
      name:'page-home',
      component:()=>import('@/views/page/HomeView.vue')
    }
      ,{
      path:'space/apps',
      name:'space-List',
      component:()=>import('@/views/space/ListView.vue')
    }]
  },{
    path:'/',
    component:BlankSpaceView,
    children:[{
      path:'auth/login',
      name:'auth-login',
      component:()=>import('@/views/auth/LoginView.vue')
    },
      {
        path:'app/:app_id',
        name:'space-apps-detail',
        component:()=>import('@/views/space/apps/DetailStudy.vue')
      }]
  }
  ],
})

// todo 路由守卫
router.beforeEach(async (to,from)=>{
  if (!isLogin()&& to.name!='auth-login'){
    return{path:'/auth/login'}
  }
  console.log("to",to)
  console.log("from",from)
})

export default router
