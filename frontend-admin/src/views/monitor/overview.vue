<template>
  <div>
    <a-row :gutter="16" style="margin-bottom: 16px">
      <a-col :span="6">
        <a-card><a-statistic title="在线设备" :value="86" suffix="台" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="离线设备" :value="12" suffix="台" value-style="color: #8c8c8c" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="今日报警" :value="7" suffix="次" value-style="color: #cf1322" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="设备在线率" :value="87.8" suffix="%" value-style="color: #3f8600" /></a-card>
      </a-col>
    </a-row>
    <a-card title="设备监测列表">
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 5 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-badge :status="record.status === '在线' ? 'success' : 'default'" :text="record.status" />
          </template>
          <template v-if="column.key === 'action'">
            <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
          </template>
        </template>
      </a-table>
    </a-card>
    <a-modal v-model:open="detailVisible" title="设备详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="设备编号">{{ currentRecord.deviceId }}</a-descriptions-item>
        <a-descriptions-item label="车辆编号">{{ currentRecord.vehicle }}</a-descriptions-item>
        <a-descriptions-item label="安装位置">{{ currentRecord.position }}</a-descriptions-item>
        <a-descriptions-item label="当前胎压">{{ currentRecord.pressure }}</a-descriptions-item>
        <a-descriptions-item label="当前温度">{{ currentRecord.temperature }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
        <a-descriptions-item label="最后上报时间">{{ currentRecord.lastReport }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { formatBeijingTime } from '@/utils/time'

const detailVisible = ref(false)
const currentRecord = ref<any>(null)

const columns = [
  { title: '设备编号', dataIndex: 'deviceId', key: 'deviceId' },
  { title: '车辆编号', dataIndex: 'vehicle', key: 'vehicle' },
  { title: '安装位置', dataIndex: 'position', key: 'position' },
  { title: '当前胎压(kPa)', dataIndex: 'pressure', key: 'pressure' },
  { title: '当前温度(℃)', dataIndex: 'temperature', key: 'temperature' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '最后上报', dataIndex: 'lastReport', key: 'lastReport' },
  { title: '操作', key: 'action', width: 80 },
]

const dataSource = reactive([
  { key: '1', deviceId: 'DEV-001', vehicle: 'MK-001', position: '左前', pressure: '820', temperature: '62', status: '在线', lastReport: formatBeijingTime(new Date(Date.now() - 60000), 'YYYY-MM-DD HH:mm') },
  { key: '2', deviceId: 'DEV-002', vehicle: 'MK-001', position: '右前', pressure: '810', temperature: '58', status: '在线', lastReport: formatBeijingTime(new Date(Date.now() - 120000), 'YYYY-MM-DD HH:mm') },
  { key: '3', deviceId: 'DEV-003', vehicle: 'MK-003', position: '左后', pressure: '790', temperature: '71', status: '在线', lastReport: formatBeijingTime(new Date(Date.now() - 180000), 'YYYY-MM-DD HH:mm') },
  { key: '4', deviceId: 'DEV-004', vehicle: 'MK-005', position: '右后', pressure: '0', temperature: '0', status: '离线', lastReport: formatBeijingTime(new Date(Date.now() - 86400000), 'YYYY-MM-DD HH:mm') },
  { key: '5', deviceId: 'DEV-005', vehicle: 'MK-007', position: '左前', pressure: '835', temperature: '55', status: '在线', lastReport: formatBeijingTime(new Date(Date.now() - 300000), 'YYYY-MM-DD HH:mm') },
  { key: '6', deviceId: 'DEV-006', vehicle: 'MK-012', position: '右前', pressure: '0', temperature: '0', status: '离线', lastReport: formatBeijingTime(new Date(Date.now() - 172800000), 'YYYY-MM-DD HH:mm') },
])

function handleDetail(record: any) {
  currentRecord.value = record
  detailVisible.value = true
}
</script>
