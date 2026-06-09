<template>
  <div>
    <a-card title="轮胎生命周期">
      <template #extra>
        <a-button type="primary" @click="handleAdd">新增记录</a-button>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'event'">
            <a-tag :color="eventColor(record.event)">{{ record.event }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定删除该记录？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑记录' : '新增记录'" @ok="handleFormOk" okText="确定" cancelText="取消" width="480px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="轮胎编号" required><a-input v-model:value="form.tireId" placeholder="请输入轮胎编号" /></a-form-item>
        <a-form-item label="事件类型" required>
          <a-select v-model:value="form.event" placeholder="请选择事件类型">
            <a-select-option value="入库">入库</a-select-option>
            <a-select-option value="安装">安装</a-select-option>
            <a-select-option value="换位">换位</a-select-option>
            <a-select-option value="翻新">翻新</a-select-option>
            <a-select-option value="报废">报废</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="操作人"><a-input v-model:value="form.operator" placeholder="请输入操作人" /></a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="form.remark" placeholder="请输入备注" :rows="2" /></a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="生命周期详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="轮胎编号">{{ currentRecord.tireId }}</a-descriptions-item>
        <a-descriptions-item label="事件类型">{{ currentRecord.event }}</a-descriptions-item>
        <a-descriptions-item label="事件时间">{{ currentRecord.time }}</a-descriptions-item>
        <a-descriptions-item label="当时里程">{{ currentRecord.mileage }}</a-descriptions-item>
        <a-descriptions-item label="操作人">{{ currentRecord.operator }}</a-descriptions-item>
        <a-descriptions-item label="备注">{{ currentRecord.remark }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'

const formVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const currentRecord = ref<any>(null)
let editKey = ''
const form = reactive({ tireId: '', event: '', operator: '', remark: '' })

const columns = [
  { title: '轮胎编号', dataIndex: 'tireId', key: 'tireId' },
  { title: '事件类型', dataIndex: 'event', key: 'event' },
  { title: '事件时间', dataIndex: 'time', key: 'time' },
  { title: '当时里程(km)', dataIndex: 'mileage', key: 'mileage' },
  { title: '操作人', dataIndex: 'operator', key: 'operator' },
  { title: '备注', dataIndex: 'remark', key: 'remark', ellipsis: true },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', tireId: 'TR-20250101001', event: '入库', time: '2025-01-01 09:00', mileage: '0', operator: '张三', remark: '新胎入库' },
  { key: '2', tireId: 'TR-20250101001', event: '安装', time: '2025-01-02 14:30', mileage: '0', operator: '李四', remark: '安装至MK-001左前' },
  { key: '3', tireId: 'TR-20250105001', event: '入库', time: '2025-01-05 10:00', mileage: '0', operator: '张三', remark: '新胎入库' },
  { key: '4', tireId: 'TR-20250105001', event: '安装', time: '2025-01-06 08:00', mileage: '0', operator: '王五', remark: '安装至MK-003左后' },
  { key: '5', tireId: 'TR-20250101002', event: '换位', time: '2025-01-20 16:00', mileage: '8,500', operator: '李四', remark: '从左前换至右前' },
  { key: '6', tireId: 'TR-20250110001', event: '翻新', time: '2025-02-01 09:00', mileage: '5,100', operator: '张三', remark: '胎面翻新处理' },
])

function eventColor(event: string) {
  return { '入库': 'blue', '安装': 'green', '换位': 'orange', '翻新': 'purple', '报废': 'red' }[event] || 'default'
}

function resetForm() { Object.assign(form, { tireId: '', event: '', operator: '', remark: '' }) }

function handleAdd() { isEdit.value = false; resetForm(); formVisible.value = true }

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { tireId: record.tireId, event: record.event, operator: record.operator, remark: record.remark })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.tireId || !form.event) { message.warning('请填写必填项'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { ...form })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), ...form, time: new Date().toISOString().slice(0, 16).replace('T', ' '), mileage: '0' })
    message.success('新增成功')
  }
  formVisible.value = false
}

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }

function handleDelete(record: any) {
  const idx = dataSource.findIndex(d => d.key === record.key)
  if (idx > -1) { dataSource.splice(idx, 1); message.success('删除成功') }
}
</script>
