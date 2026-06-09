<template>
  <div>
    <a-row :gutter="16" style="margin-bottom: 16px">
      <a-col :span="6">
        <a-card><a-statistic title="本月报警总数" :value="42" suffix="次" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="胎压异常占比" :value="58.3" suffix="%" value-style="color: #cf1322" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="温度异常占比" :value="31.0" suffix="%" value-style="color: #fa8c16" /></a-card>
      </a-col>
      <a-col :span="6">
        <a-card><a-statistic title="平均处理时长" :value="2.5" suffix="小时" value-style="color: #3f8600" /></a-card>
      </a-col>
    </a-row>
    <a-card title="月度报警趋势">
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="false">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'trend'">
            <span :style="{ color: record.trend === '↑' ? '#cf1322' : '#3f8600' }">{{ record.trend }} {{ record.change }}</span>
          </template>
          <template v-if="column.key === 'action'">
            <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="detailVisible" title="月度分析详情" :footer="null" width="520px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="月份">{{ currentRecord.month }}</a-descriptions-item>
        <a-descriptions-item label="报警总数">{{ currentRecord.total }} 次</a-descriptions-item>
        <a-descriptions-item label="胎压异常">{{ currentRecord.pressure }} 次</a-descriptions-item>
        <a-descriptions-item label="温度异常">{{ currentRecord.temperature }} 次</a-descriptions-item>
        <a-descriptions-item label="漏气报警">{{ currentRecord.leak }} 次</a-descriptions-item>
        <a-descriptions-item label="环比变化">{{ currentRecord.trend }} {{ currentRecord.change }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const detailVisible = ref(false)
const currentRecord = ref<any>(null)

const columns = [
  { title: '月份', dataIndex: 'month', key: 'month' },
  { title: '报警总数', dataIndex: 'total', key: 'total' },
  { title: '胎压异常', dataIndex: 'pressure', key: 'pressure' },
  { title: '温度异常', dataIndex: 'temperature', key: 'temperature' },
  { title: '漏气报警', dataIndex: 'leak', key: 'leak' },
  { title: '环比', key: 'trend' },
  { title: '操作', key: 'action', width: 80 },
]

const dataSource = reactive([
  { key: '1', month: '2025-02', total: 42, pressure: 24, temperature: 13, leak: 5, trend: '↑', change: '+16.7%' },
  { key: '2', month: '2025-01', total: 36, pressure: 20, temperature: 11, leak: 5, trend: '↓', change: '-10.0%' },
  { key: '3', month: '2024-12', total: 40, pressure: 22, temperature: 12, leak: 6, trend: '↑', change: '+8.1%' },
  { key: '4', month: '2024-11', total: 37, pressure: 21, temperature: 10, leak: 6, trend: '↓', change: '-5.1%' },
  { key: '5', month: '2024-10', total: 39, pressure: 23, temperature: 9, leak: 7, trend: '↑', change: '+11.4%' },
  { key: '6', month: '2024-09', total: 35, pressure: 19, temperature: 11, leak: 5, trend: '↓', change: '-7.9%' },
])

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }
</script>
