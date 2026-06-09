<template>
  <div>
    <a-card>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <span style="font-size: 16px; font-weight: 500;">{{ title }}</span>
        <a-space>
          <a-button type="primary" @click="handleAdd">新增</a-button>
          <a-button @click="handleExport">导出</a-button>
          <a-button @click="handleRefresh">刷新</a-button>
        </a-space>
      </div>
      <a-table :columns="defaultColumns" :data-source="[]" :pagination="false" size="small">
        <template #emptyText>
          <a-empty description="暂无数据" />
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { showDevTip } from '@/utils/tip'

const route = useRoute()
const title = computed(() => (route.meta?.title as string) || '功能页面')

const defaultColumns = [
  { title: '序号', dataIndex: 'index', key: 'index', width: 80 },
  { title: '名称', dataIndex: 'name', key: 'name' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '更新时间', dataIndex: 'updateTime', key: 'updateTime' },
  { title: '操作', dataIndex: 'action', key: 'action' },
]

function handleAdd() {
  showDevTip('新增')
}
function handleExport() {
  showDevTip('导出')
}
function handleRefresh() {
  showDevTip('刷新')
}
</script>
