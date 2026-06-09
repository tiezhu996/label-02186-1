import type { MockMethod } from 'vite-plugin-mock'

const adminMenus = [
  {
    key: 'dashboard',
    title: '系统首页',
    icon: 'DashboardOutlined',
    path: '/dashboard',
  },
  {
    key: 'monitor',
    title: '实时监测',
    icon: 'MonitorOutlined',
    children: [
      { key: 'monitor-overview', title: '监测总览', path: '/monitor/overview' },
      { key: 'monitor-alert', title: '报警管理', path: '/monitor/alert' },
    ],
  },
  {
    key: 'tire',
    title: '轮胎管理',
    icon: 'ToolOutlined',
    children: [
      { key: 'tire-list', title: '轮胎台账', path: '/tire/list' },
      { key: 'tire-lifecycle', title: '生命周期', path: '/tire/lifecycle' },
    ],
  },
  {
    key: 'vehicle',
    title: '车辆管理',
    icon: 'CarOutlined',
    children: [
      { key: 'vehicle-list', title: '车辆列表', path: '/vehicle/list' },
      { key: 'vehicle-bindtire', title: '轮胎绑定', path: '/vehicle/bindtire' },
    ],
  },
  {
    key: 'report',
    title: '统计报表',
    icon: 'BarChartOutlined',
    children: [
      { key: 'report-analysis', title: '数据分析', path: '/report/analysis' },
      { key: 'report-export', title: '报表导出', path: '/report/export' },
    ],
  },
  {
    key: 'system',
    title: '系统管理',
    icon: 'SettingOutlined',
    children: [
      { key: 'system-user', title: '用户管理', path: '/system/user' },
      { key: 'system-role', title: '角色管理', path: '/system/role' },
    ],
  },
]

const operatorMenus = [
  {
    key: 'dashboard',
    title: '系统首页',
    icon: 'DashboardOutlined',
    path: '/dashboard',
  },
  {
    key: 'monitor',
    title: '实时监测',
    icon: 'MonitorOutlined',
    children: [
      { key: 'monitor-overview', title: '监测总览', path: '/monitor/overview' },
      { key: 'monitor-alert', title: '报警管理', path: '/monitor/alert' },
    ],
  },
  {
    key: 'tire',
    title: '轮胎管理',
    icon: 'ToolOutlined',
    children: [
      { key: 'tire-list', title: '轮胎台账', path: '/tire/list' },
      { key: 'tire-lifecycle', title: '生命周期', path: '/tire/lifecycle' },
    ],
  },
  {
    key: 'vehicle',
    title: '车辆管理',
    icon: 'CarOutlined',
    children: [
      { key: 'vehicle-list', title: '车辆列表', path: '/vehicle/list' },
      { key: 'vehicle-bindtire', title: '轮胎绑定', path: '/vehicle/bindtire' },
    ],
  },
]

export default [
  {
    url: '/api/menu/list',
    method: 'get',
    response: ({ headers }: any) => {
      const token = (headers.authorization || '').replace('Bearer ', '')
      const isAdmin = token.includes('admin')
      return {
        code: 200,
        message: 'ok',
        data: isAdmin ? adminMenus : operatorMenus,
      }
    },
  },
] as MockMethod[]
