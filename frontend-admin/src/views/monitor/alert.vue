<template>
  <div>
    <a-card title="报警管理">
      <template #extra>
        <a-space>
          <a-select v-model:value="filterStatus" style="width: 120px" placeholder="状态筛选" allowClear>
            <a-select-option value="待处理">待处理</a-select-option>
            <a-select-option value="处理中">处理中</a-select-option>
            <a-select-option value="已处理">已处理</a-select-option>
          </a-select>
          <a-button type="primary" @click="handleExport">导出</a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="filteredData" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="statusColor(record.status)">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.key === 'level'">
            <a-tag :color="record.level === '严重' ? 'red' : record.level === '警告' ? 'orange' : 'blue'">{{ record.level }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleProcess(record)" v-if="record.status !== '已处理'">处理</a-button>
              <a-popconfirm title="确定删除该报警记录？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>
    <a-modal v-model:open="detailVisible" title="报警详情" :footer="null" width="520px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="报警编号">{{ currentRecord.alertId }}</a-descriptions-item>
        <a-descriptions-item label="车辆编号">{{ currentRecord.vehicle }}</a-descriptions-item>
        <a-descriptions-item label="轮胎位置">{{ currentRecord.position }}</a-descriptions-item>
        <a-descriptions-item label="报警类型">{{ currentRecord.type }}</a-descriptions-item>
        <a-descriptions-item label="报警级别">{{ currentRecord.level }}</a-descriptions-item>
        <a-descriptions-item label="报警值">{{ currentRecord.value }}</a-descriptions-item>
        <a-descriptions-item label="报警时间">{{ currentRecord.time }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { message, Modal } from 'ant-design-vue'
import { formatBeijingTime } from '@/utils/time'
import { showDevTip } from '@/utils/tip'

const detailVisible = ref(false)
const currentRecord = ref<any>(null)
const filterStatus = ref<string | undefined>(undefined)

const columns = [
  { title: '报警编号', dataIndex: 'alertId', key: 'alertId' },
  { title: '时间', dataIndex: 'time', key: 'time' },
  { title: '车辆编号', dataIndex: 'vehicle', key: 'vehicle' },
  { title: '轮胎位置', dataIndex: 'position', key: 'position' },
  { title: '报警类型', dataIndex: 'type', key: 'type' },
  { title: '级别', dataIndex: 'level', key: 'level' },
  { title: '报警值', dataIndex: 'value', key: 'value' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', alertId: 'ALT-20250201001', time: formatBeijingTime(new Date(Date.now() - 1800000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-001', position: '左前', type: '胎压过低', level: '严重', value: '520 kPa', status: '待处理' },
  { key: '2', alertId: 'ALT-20250201002', time: formatBeijingTime(new Date(Date.now() - 3600000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-003', position: '右后', type: '温度过高', level: '警告', value: '95 ℃', status: '处理中' },
  { key: '3', alertId: 'ALT-20250201003', time: formatBeijingTime(new Date(Date.now() - 7200000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-007', position: '左后', type: '胎压过低', level: '严重', value: '480 kPa', status: '待处理' },
  { key: '4', alertId: 'ALT-20250131001', time: formatBeijingTime(new Date(Date.now() - 86400000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-012', position: '右前', type: '漏气报警', level: '严重', value: '压降 50kPa/h', status: '已处理' },
  { key: '5', alertId: 'ALT-20250131002', time: formatBeijingTime(new Date(Date.now() - 90000000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-005', position: '左前', type: '温度过高', level: '警告', value: '88 ℃', status: '已处理' },
  { key: '6', alertId: 'ALT-20250130001', time: formatBeijingTime(new Date(Date.now() - 172800000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-009', position: '右后', type: '胎压过高', level: '提示', value: '1050 kPa', status: '已处理' },
])

const filteredData = computed(() => {
  if (!filterStatus.value) return dataSource
  return dataSource.filter(d => d.status === filterStatus.value)
})

function statusColor(status: string) {
  return { '已处理': 'green', '处理中': 'orange', '待处理': 'red' }[status] || 'default'
}

function handleDetail(record: any) {
  currentRecord.value = record
  detailVisible.value = true
}

function handleProcess(record: any) {
  Modal.confirm({
    title: '处理报警',
    content: `确认将报警 ${record.alertId} 标记为已处理？`,
    okText: '确认处理',
    cancelText: '取消',
    onOk() {
      record.status = '已处理'
      message.success('处理成功')
    },
  })
}

function handleDelete(record: any) {
  const idx = dataSource.findIndex(d => d.key === record.key)
  if (idx > -1) { dataSource.splice(idx, 1); message.success('删除成功') }
}

function handleExport() {
  showDevTip('导出')
}
</script>
