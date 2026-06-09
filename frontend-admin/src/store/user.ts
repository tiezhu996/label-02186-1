import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface MenuItem {
  key: string
  title: string
  icon?: string
  path?: string
  children?: MenuItem[]
}

export interface UserInfo {
  id: number
  username: string
  name: string
  role: string
  avatar: string
}

const fakeTokens: Record<string, string> = {
  admin: 'token-admin-123456',
  operator: 'token-operator-789012',
}

const fakeUsers: Record<string, UserInfo> = {
  'token-admin-123456': { id: 1, username: 'admin', name: '系统管理员', role: 'admin', avatar: '' },
  'token-operator-789012': { id: 2, username: 'operator', name: '操作员', role: 'operator', avatar: '' },
}

const adminMenus: MenuItem[] = [
  { key: 'dashboard', title: '系统首页', icon: 'DashboardOutlined', path: '/dashboard' },
  { key: 'monitor', title: '实时监测', icon: 'MonitorOutlined', children: [
    { key: 'monitor-overview', title: '监测总览', path: '/monitor/overview' },
    { key: 'monitor-alert', title: '报警管理', path: '/monitor/alert' },
  ]},
  { key: 'tire', title: '轮胎管理', icon: 'ToolOutlined', children: [
    { key: 'tire-list', title: '轮胎台账', path: '/tire/list' },
    { key: 'tire-lifecycle', title: '生命周期', path: '/tire/lifecycle' },
  ]},
  { key: 'vehicle', title: '车辆管理', icon: 'CarOutlined', children: [
    { key: 'vehicle-list', title: '车辆列表', path: '/vehicle/list' },
    { key: 'vehicle-bindtire', title: '轮胎绑定', path: '/vehicle/bindtire' },
  ]},
  { key: 'report', title: '统计报表', icon: 'BarChartOutlined', children: [
    { key: 'report-analysis', title: '数据分析', path: '/report/analysis' },
    { key: 'report-export', title: '报表导出', path: '/report/export' },
  ]},
  { key: 'system', title: '系统管理', icon: 'SettingOutlined', children: [
    { key: 'system-user', title: '用户管理', path: '/system/user' },
    { key: 'system-role', title: '角色管理', path: '/system/role' },
  ]},
]

const operatorMenus: MenuItem[] = [
  { key: 'dashboard', title: '系统首页', icon: 'DashboardOutlined', path: '/dashboard' },
  { key: 'monitor', title: '实时监测', icon: 'MonitorOutlined', children: [
    { key: 'monitor-overview', title: '监测总览', path: '/monitor/overview' },
    { key: 'monitor-alert', title: '报警管理', path: '/monitor/alert' },
  ]},
  { key: 'tire', title: '轮胎管理', icon: 'ToolOutlined', children: [
    { key: 'tire-list', title: '轮胎台账', path: '/tire/list' },
    { key: 'tire-lifecycle', title: '生命周期', path: '/tire/lifecycle' },
  ]},
  { key: 'vehicle', title: '车辆管理', icon: 'CarOutlined', children: [
    { key: 'vehicle-list', title: '车辆列表', path: '/vehicle/list' },
    { key: 'vehicle-bindtire', title: '轮胎绑定', path: '/vehicle/bindtire' },
  ]},
]

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)
  const menus = ref<MenuItem[]>([])
  const selectedKeys = ref<string[]>([])
  const openKeys = ref<string[]>([])

  async function login(username: string, password: string) {
    const t = fakeTokens[username]
    if (!t || password !== '123456') {
      throw new Error('用户名或密码错误')
    }
    token.value = t
    localStorage.setItem('token', t)
  }

  async function getUserInfo() {
    const user = fakeUsers[token.value]
    if (!user) throw new Error('未授权')
    userInfo.value = { ...user }
  }

  async function getMenus() {
    const isAdmin = token.value.includes('admin')
    menus.value = isAdmin ? adminMenus : operatorMenus
  }

  function updateMenuStatusByPath(path: string) {
    if (!menus.value.length) return
    
    const menuPathMap: Record<string, string> = {}
    menus.value.forEach((menu: MenuItem) => {
      if (menu.path) menuPathMap[menu.key] = menu.path
      menu.children?.forEach((child) => {
        if (child.path) menuPathMap[child.key] = child.path
      })
    })

    for (const [key, menuPath] of Object.entries(menuPathMap)) {
      if (path === menuPath) {
        selectedKeys.value = [key]
        const parent = menus.value.find((m: MenuItem) =>
          m.children?.some((c) => c.key === key)
        )
        openKeys.value = parent ? [parent.key] : []
        break
      }
    }
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    menus.value = []
    selectedKeys.value = []
    openKeys.value = []
    localStorage.removeItem('token')
  }

  return { 
    token, 
    userInfo, 
    menus, 
    selectedKeys, 
    openKeys, 
    login, 
    getUserInfo, 
    getMenus, 
    updateMenuStatusByPath,
    logout 
  }
})
