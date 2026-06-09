<template>
  <div>
    <a-row :gutter="16">
      <a-col :span="6">
        <a-card hoverable @click="handleCardClick('在线车辆')" class="stat-card">
          <a-statistic title="在线车辆" :value="128" suffix="辆" :value-style="{ color: '#1677ff' }" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card hoverable @click="handleCardClick('轮胎总数')" class="stat-card">
          <a-statistic title="轮胎总数" :value="1024" suffix="条" :value-style="{ color: '#722ed1' }" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card hoverable @click="handleCardClick('今日报警')" class="stat-card">
          <a-statistic title="今日报警" :value="7" suffix="次" :value-style="{ color: '#cf1322' }" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card hoverable @click="handleCardClick('轮胎健康率')" class="stat-card">
          <a-statistic title="轮胎健康率" :value="96.5" suffix="%" :value-style="{ color: '#3f8600' }" />
        </a-card>
      </a-col>
    </a-row>
    <a-card style="margin-top: 16px">
      <template #title>
        <span>最近报警记录</span>
        <span style="float: right; font-size: 13px; color: #8c8c8c;">北京时间 UTC+8：{{ currentTime }}</span>
      </template>
      <a-table :columns="columns" :data-source="alertData" :pagination="false" size="small">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="statusColor(record.status)">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="detailVisible" title="报警详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="时间">{{ currentRecord.time }}</a-descriptions-item>
        <a-descriptions-item label="车辆编号">{{ currentRecord.vehicle }}</a-descriptions-item>
        <a-descriptions-item label="轮胎位置">{{ currentRecord.position }}</a-descriptions-item>
        <a-descriptions-item label="报警类型">{{ currentRecord.type }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { formatBeijingTime } from '@/utils/time'
import { showDevTip } from '@/utils/tip'

const currentTime = ref(formatBeijingTime())
const detailVisible = ref(false)
const currentRecord = ref<any>(null)
let timer: ReturnType<typeof setInterval>

onMounted(() => { timer = setInterval(() => { currentTime.value = formatBeijingTime() }, 1000) })
onUnmounted(() => clearInterval(timer))

const columns = [
  { title: '时间', dataIndex: 'time', key: 'time' },
  { title: '车辆编号', dataIndex: 'vehicle', key: 'vehicle' },
  { title: '轮胎位置', dataIndex: 'position', key: 'position' },
  { title: '报警类型', dataIndex: 'type', key: 'type' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '操作', key: 'action', width: 80 },
]

const alertData = [
  { key: '1', time: formatBeijingTime(new Date(Date.now() - 3600000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-001', position: '左前', type: '胎压过低', status: '已处理' },
  { key: '2', time: formatBeijingTime(new Date(Date.now() - 7200000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-003', position: '右后', type: '温度过高', status: '处理中' },
  { key: '3', time: formatBeijingTime(new Date(Date.now() - 10800000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-007', position: '左后', type: '胎压过低', status: '待处理' },
  { key: '4', time: formatBeijingTime(new Date(Date.now() - 86400000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-012', position: '右前', type: '漏气报警', status: '已处理' },
  { key: '5', time: formatBeijingTime(new Date(Date.now() - 90000000), 'YYYY-MM-DD HH:mm'), vehicle: 'MK-005', position: '左前', type: '温度过高', status: '已处理' },
]

function statusColor(s: string) { return { '已处理': 'green', '处理中': 'orange', '待处理': 'red' }[s] || 'default' }

function handleCardClick(name: string) { showDevTip(`${name}详情`) }

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }
</script>

<style scoped>
.stat-card { transition: all 0.3s; }
.stat-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
</style>
