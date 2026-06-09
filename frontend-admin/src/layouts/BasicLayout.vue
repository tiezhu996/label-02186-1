<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider v-model:collapsed="collapsed" collapsible theme="light" :width="240">
      <div class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#1677ff" stroke-width="2" fill="rgba(22,119,255,0.08)" />
            <circle cx="16" cy="16" r="6" stroke="#1677ff" stroke-width="1.5" fill="none" />
            <circle cx="16" cy="16" r="2" fill="#1677ff" />
          </svg>
        </div>
        <span v-if="!collapsed" class="logo-text">MJD OTR</span>
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        v-model:openKeys="openKeys"
        mode="inline"
        theme="light"
        @click="handleMenuClick"
      >
        <template v-for="menu in userStore.menus" :key="menu.key">
          <a-menu-item v-if="!menu.children" :key="menu.key">
            <template #icon><component :is="iconMap[menu.icon || '']" /></template>
            <span>{{ menu.title }}</span>
          </a-menu-item>
          <a-sub-menu v-else :key="menu.key">
            <template #icon><component :is="iconMap[menu.icon || '']" /></template>
            <template #title>{{ menu.title }}</template>
            <a-menu-item v-for="child in menu.children" :key="child.key">
              {{ child.title }}
            </a-menu-item>
          </a-sub-menu>
        </template>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="layout-header">
        <div class="header-left">
          <a-breadcrumb>
            <a-breadcrumb-item>{{ currentRoute?.meta?.title || '首页' }}</a-breadcrumb-item>
          </a-breadcrumb>
        </div>
        <div class="header-right">
          <a-dropdown>
            <span class="user-info">
              <a-avatar size="small" :style="{ background: '#1677ff', marginRight: '8px', fontSize: '13px' }">
                {{ userStore.userInfo?.name?.charAt(0) || 'U' }}
              </a-avatar>
              {{ userStore.userInfo?.name || '用户' }}
            </span>
            <template #overlay>
              <a-menu>
                <a-menu-item key="logout" @click="handleLogout">退出登录</a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </a-layout-header>
      <a-layout-content class="layout-content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Modal } from 'ant-design-vue'
import {
  DashboardOutlined,
  MonitorOutlined,
  ToolOutlined,
  CarOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons-vue'
import { useUserStore } from '@/store/user'
import type { MenuItem } from '@/store/user'

const router = useRouter()
const currentRoute = useRoute()
const userStore = useUserStore()

const collapsed = ref(false)
const selectedKeys = ref<string[]>([])
const openKeys = ref<string[]>([])

const iconMap: Record<string, any> = {
  DashboardOutlined,
  MonitorOutlined,
  ToolOutlined,
  CarOutlined,
  BarChartOutlined,
  SettingOutlined,
}

const menuPathMap = computed(() => {
  const map: Record<string, string> = {}
  userStore.menus.forEach((menu: MenuItem) => {
    if (menu.path) map[menu.key] = menu.path
    menu.children?.forEach((child) => {
      if (child.path) map[child.key] = child.path
    })
  })
  return map
})

function syncMenuState(path: string) {
  for (const [key, menuPath] of Object.entries(menuPathMap.value)) {
    if (path === menuPath) {
      selectedKeys.value = [key]
      const parent = userStore.menus.find((m: MenuItem) =>
        m.children?.some((c) => c.key === key)
      )
      if (parent && !openKeys.value.includes(parent.key)) {
        openKeys.value = [...openKeys.value, parent.key]
      }
      break
    }
  }
}

function handleMenuClick({ key }: { key: string }) {
  const path = menuPathMap.value[key]
  if (path) router.push(path)
}

function handleLogout() {
  Modal.confirm({
    title: '确认退出',
    content: '确定要退出登录吗？',
    okText: '确定',
    cancelText: '取消',
    onOk() {
      userStore.logout()
      router.push('/login')
    },
  })
}

watch(
  [() => currentRoute.path, menuPathMap],
  ([path]) => {
    syncMenuState(path)
  },
  { immediate: true }
)

async function initStore() {
  if (!userStore.userInfo) {
    await userStore.getUserInfo()
    await userStore.getMenus()
  }
  syncMenuState(currentRoute.path)
}
initStore()
</script>

<style scoped>
.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-bottom: 1px solid #f0f0f0;
}
.logo-icon {
  display: flex;
  align-items: center;
}
.logo-text {
  font-size: 17px;
  font-weight: 700;
  color: #1677ff;
  letter-spacing: 1px;
}
.layout-header {
  background: #fff;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
  height: 56px;
  line-height: 56px;
}
.header-right {
  display: flex;
  align-items: center;
}
.user-info {
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}
.user-info:hover {
  background: #f5f5f5;
}
.layout-content {
  margin: 16px;
  padding: 20px;
  background: #f0f2f5;
  border-radius: 8px;
  min-height: 280px;
}
</style>
