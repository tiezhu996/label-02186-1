<template>
  <div>
    <a-card title="报表导出">
      <template #extra>
        <a-button type="primary" @click="handleAdd">新建导出任务</a-button>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === '已完成' ? 'green' : record.status === '生成中' ? 'processing' : 'red'">{{ record.status }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleDownload(record)" :disabled="record.status !== '已完成'">下载</a-button>
              <a-popconfirm title="确定删除该导出记录？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" title="新建导出任务" @ok="handleFormOk" okText="确定" cancelText="取消" width="480px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="报表名称" required><a-input v-model:value="form.name" placeholder="请输入报表名称" /></a-form-item>
        <a-form-item label="报表类型" required>
          <a-select v-model:value="form.type" placeholder="请选择报表类型">
            <a-select-option value="报警统计报表">报警统计报表</a-select-option>
            <a-select-option value="轮胎健康报表">轮胎健康报表</a-select-option>
            <a-select-option value="车辆运行报表">车辆运行报表</a-select-option>
            <a-select-option value="月度综合报表">月度综合报表</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="数据范围">
          <a-range-picker v-model:value="form.dateRange" style="width: 100%" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="导出任务详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="任务编号">{{ currentRecord.taskId }}</a-descriptions-item>
        <a-descriptions-item label="报表名称">{{ currentRecord.name }}</a-descriptions-item>
        <a-descriptions-item label="报表类型">{{ currentRecord.type }}</a-descriptions-item>
        <a-descriptions-item label="数据范围">{{ currentRecord.dateRange }}</a-descriptions-item>
        <a-descriptions-item label="文件大小">{{ currentRecord.fileSize }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
        <a-descriptions-item label="创建时间">{{ currentRecord.createTime }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'

const formVisible = ref(false)
const detailVisible = ref(false)
const currentRecord = ref<any>(null)
const form = reactive({ name: '', type: '', dateRange: null as any })

const columns = [
  { title: '任务编号', dataIndex: 'taskId', key: 'taskId' },
  { title: '报表名称', dataIndex: 'name', key: 'name' },
  { title: '报表类型', dataIndex: 'type', key: 'type' },
  { title: '数据范围', dataIndex: 'dateRange', key: 'dateRange' },
  { title: '文件大小', dataIndex: 'fileSize', key: 'fileSize' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', taskId: 'EXP-001', name: '2025年1月报警统计', type: '报警统计报表', dateRange: '2025-01-01 ~ 2025-01-31', fileSize: '256 KB', status: '已完成', createTime: '2025-02-01 09:00' },
  { key: '2', taskId: 'EXP-002', name: '2025年1月轮胎健康', type: '轮胎健康报表', dateRange: '2025-01-01 ~ 2025-01-31', fileSize: '180 KB', status: '已完成', createTime: '2025-02-01 09:15' },
  { key: '3', taskId: 'EXP-003', name: '2025年1月车辆运行', type: '车辆运行报表', dateRange: '2025-01-01 ~ 2025-01-31', fileSize: '320 KB', status: '已完成', createTime: '2025-02-01 10:00' },
  { key: '4', taskId: 'EXP-004', name: '2025年2月报警统计', type: '报警统计报表', dateRange: '2025-02-01 ~ 2025-02-28', fileSize: '-', status: '生成中', createTime: '2025-02-27 08:00' },
  { key: '5', taskId: 'EXP-005', name: '2024年度综合报表', type: '月度综合报表', dateRange: '2024-01-01 ~ 2024-12-31', fileSize: '1.2 MB', status: '已完成', createTime: '2025-01-05 14:00' },
])

function handleAdd() {
  Object.assign(form, { name: '', type: '', dateRange: null })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.name || !form.type) { message.warning('请填写必填项'); return }
  dataSource.push({
    key: Date.now().toString(), taskId: `EXP-${String(dataSource.length + 1).padStart(3, '0')}`,
    name: form.name, type: form.type, dateRange: form.dateRange ? `${form.dateRange[0]?.format?.('YYYY-MM-DD') || ''} ~ ${form.dateRange[1]?.format?.('YYYY-MM-DD') || ''}` : '-',
    fileSize: '-', status: '生成中', createTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
  })
  message.success('导出任务已创建')
  formVisible.value = false
}

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }

function handleDownload(record: any) { message.success(`${record.name} 下载成功`) }

function handleDelete(record: any) {
  const idx = dataSource.findIndex(d => d.key === record.key)
  if (idx > -1) { dataSource.splice(idx, 1); message.success('删除成功') }
}
</script>
