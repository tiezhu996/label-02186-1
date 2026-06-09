import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('@/layouts/BasicLayout.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/views/dashboard/index.vue'), meta: { title: '系统首页' } },
      { path: 'monitor/overview', name: 'MonitorOverview', component: () => import('@/views/monitor/overview.vue'), meta: { title: '监测总览' } },
      { path: 'monitor/alert', name: 'MonitorAlert', component: () => import('@/views/monitor/alert.vue'), meta: { title: '报警管理' } },
      { path: 'tire/list', name: 'TireList', component: () => import('@/views/tire/list.vue'), meta: { title: '轮胎台账' } },
      { path: 'tire/lifecycle', name: 'TireLifecycle', component: () => import('@/views/tire/lifecycle.vue'), meta: { title: '生命周期' } },
      { path: 'vehicle/list', name: 'VehicleList', component: () => import('@/views/vehicle/list.vue'), meta: { title: '车辆列表' } },
      { path: 'vehicle/bindtire', name: 'VehicleBindtire', component: () => import('@/views/vehicle/bindtire.vue'), meta: { title: '轮胎绑定' } },
      { path: 'report/analysis', name: 'ReportAnalysis', component: () => import('@/views/report/analysis.vue'), meta: { title: '数据分析' } },
      { path: 'report/export', name: 'ReportExport', component: () => import('@/views/report/export.vue'), meta: { title: '报表导出' } },
      { path: 'system/user', name: 'SystemUser', component: () => import('@/views/system/user.vue'), meta: { title: '用户管理' } },
      { path: 'system/role', name: 'SystemRole', component: () => import('@/views/system/role.vue'), meta: { title: '角色管理' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/dashboard')
  } else {
    next()
  }
  document.title = (to.meta.title as string) || 'MJD OTR Health Management System'
})

export default router
