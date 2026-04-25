import { createRouter,createWebHistory } from "vue-router";

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path:'/login',
        name:'Login',
        component:() => import('../view/Login.vue') //路由懒加载
    },
    {
        path:'/forget',
        name:'Forget',
        component:() => import('../view/auth/Forget.vue') //路由懒加载
    },
    {
        path:'/register',
        name:'Register',
        component:() => import('../view/auth/Register.vue') //路由懒加载
    },
    {
        path:'/home',
        name:'Home',
        component:() => import('../view/Home.vue'),
        meta:{requiresAuth:true} //需要登录
    },//404重定向到登录页
    {
        path:'/:patchMatch(.*)*',
        redirect:'/login'
    }
]

const router = createRouter({
    history:createWebHistory(import.meta.env.BASE_URL),
    routes
})

// //用户登录后 禁止返回登录页
// router.beforeEach((to,from,next) => {

//     const token = localStorage.getItem('token');
//     if(token && to.path === '/login')
//         {
//             return next('/')
//         }
// })

export default router