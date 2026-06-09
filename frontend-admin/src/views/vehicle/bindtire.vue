<template>
  <div>
    <a-card title="轮胎绑定">
      <template #extra>
        <a-button type="primary" @click="handleAdd">新增绑定</a-button>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'bindStatus'">
            <a-tag :color="record.bindStatus === '已绑定' ? 'green' : 'default'">{{ record.bindStatus }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定解绑该轮胎？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>解绑</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑绑定' : '新增绑定'" @ok="handleFormOk" okText="确定" cancelText="取消" width="480px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="车辆编号" required><a-input v-model:value="form.vehicleId" placeholder="请输入车辆编号" /></a-form-item>
        <a-form-item label="轮胎编号" required><a-input v-model:value="form.tireId" placeholder="请输入轮胎编号" /></a-form-item>
        <a-form-item label="安装位置" required>
          <a-select v-model:value="form.position" placeholder="请选择安装位置">
            <a-select-option value="左前">左前</a-select-option>
            <a-select-option value="右前">右前</a-select-option>
            <a-select-option value="左后">左后</a-select-option>
            <a-select-option value="右后">右后</a-select-option>
            <a-select-option value="左中">左中</a-select-option>
            <a-select-option value="右中">右中</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="操作人"><a-input v-model:value="form.operator" placeholder="请输入操作人" /></a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="绑定详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="车辆编号">{{ currentRecord.vehicleId }}</a-descriptions-item>
        <a-descriptions-item label="轮胎编号">{{ currentRecord.tireId }}</a-descriptions-item>
        <a-descriptions-item label="安装位置">{{ currentRecord.position }}</a-descriptions-item>
        <a-descriptions-item label="绑定状态">{{ currentRecord.bindStatus }}</a-descriptions-item>
        <a-descriptions-item label="绑定时间">{{ currentRecord.bindTime }}</a-descriptions-item>
        <a-descriptions-item label="操作人">{{ currentRecord.operator }}</a-descriptions-item>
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
const form = reactive({ vehicleId: '', tireId: '', position: '', operator: '' })

const columns = [
  { title: '车辆编号', dataIndex: 'vehicleId', key: 'vehicleId' },
  { title: '轮胎编号', dataIndex: 'tireId', key: 'tireId' },
  { title: '安装位置', dataIndex: 'position', key: 'position' },
  { title: '绑定状态', dataIndex: 'bindStatus', key: 'bindStatus' },
  { title: '绑定时间', dataIndex: 'bindTime', key: 'bindTime' },
  { title: '操作人', dataIndex: 'operator', key: 'operator' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', vehicleId: 'MK-001', tireId: 'TR-20250101001', position: '左前', bindStatus: '已绑定', bindTime: '2025-01-02 14:30', operator: '李四' },
  { key: '2', vehicleId: 'MK-001', tireId: 'TR-20250101002', position: '右前', bindStatus: '已绑定', bindTime: '2025-01-02 14:45', operator: '李四' },
  { key: '3', vehicleId: 'MK-003', tireId: 'TR-20250105001', position: '左后', bindStatus: '已绑定', bindTime: '2025-01-06 08:00', operator: '王五' },
  { key: '4', vehicleId: 'MK-003', tireId: 'TR-20250105002', position: '右后', bindStatus: '已绑定', bindTime: '2025-01-06 08:15', operator: '王五' },
  { key: '5', vehicleId: 'MK-007', tireId: 'TR-20250110001', position: '左前', bindStatus: '已绑定', bindTime: '2025-01-11 10:00', operator: '张三' },
  { key: '6', vehicleId: 'MK-012', tireId: 'TR-20250115001', position: '右前', bindStatus: '已绑定', bindTime: '2025-01-16 09:30', operator: '张三' },
])

function resetForm() { Object.assign(form, { vehicleId: '', tireId: '', position: '', operator: '' }) }

function handleAdd() { isEdit.value = false; resetForm(); formVisible.value = true }

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { vehicleId: record.vehicleId, tireId: record.tireId, position: record.position, operator: record.operator })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.vehicleId || !form.tireId || !form.position) { message.warning('请填写必填项'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { ...form })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), ...form, bindStatus: '已绑定', bindTime: new Date().toISOString().slice(0, 16).replace('T', ' ') })
    message.success('绑定成功')
  }
  formVisible.value = false
}

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }

function handleDelete(record: any) {
  const idx = dataSource.findIndex(d => d.key === record.key)
  if (idx > -1) { dataSource.splice(idx, 1); message.success('解绑成功') }
}
</script>
