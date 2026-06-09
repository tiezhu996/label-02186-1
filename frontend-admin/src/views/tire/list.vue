<template>
  <div>
    <a-card title="轮胎台账">
      <template #extra>
        <a-space>
          <a-button type="primary" @click="handleAdd">新增轮胎</a-button>
          <a-button @click="handleExport">导出</a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'healthStatus'">
            <a-tag :color="record.healthStatus === '良好' ? 'green' : record.healthStatus === '注意' ? 'orange' : 'red'">{{ record.healthStatus }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定删除该轮胎？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑轮胎' : '新增轮胎'" @ok="handleFormOk" okText="确定" cancelText="取消" width="520px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="轮胎编号" required><a-input v-model:value="form.tireId" placeholder="请输入轮胎编号" /></a-form-item>
        <a-form-item label="品牌"><a-input v-model:value="form.brand" placeholder="请输入品牌" /></a-form-item>
        <a-form-item label="规格型号"><a-input v-model:value="form.spec" placeholder="请输入规格型号" /></a-form-item>
        <a-form-item label="安装车辆"><a-input v-model:value="form.vehicle" placeholder="请输入安装车辆编号" /></a-form-item>
        <a-form-item label="安装位置">
          <a-select v-model:value="form.position" placeholder="请选择安装位置">
            <a-select-option value="左前">左前</a-select-option>
            <a-select-option value="右前">右前</a-select-option>
            <a-select-option value="左后">左后</a-select-option>
            <a-select-option value="右后">右后</a-select-option>
          </a-select>
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="轮胎详情" :footer="null" width="520px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="轮胎编号">{{ currentRecord.tireId }}</a-descriptions-item>
        <a-descriptions-item label="品牌">{{ currentRecord.brand }}</a-descriptions-item>
        <a-descriptions-item label="规格型号">{{ currentRecord.spec }}</a-descriptions-item>
        <a-descriptions-item label="安装车辆">{{ currentRecord.vehicle }}</a-descriptions-item>
        <a-descriptions-item label="安装位置">{{ currentRecord.position }}</a-descriptions-item>
        <a-descriptions-item label="已行驶里程">{{ currentRecord.mileage }}</a-descriptions-item>
        <a-descriptions-item label="健康状态">{{ currentRecord.healthStatus }}</a-descriptions-item>
        <a-descriptions-item label="入库时间">{{ currentRecord.createTime }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'
import { showDevTip } from '@/utils/tip'

const formVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const currentRecord = ref<any>(null)
let editKey = ''

const form = reactive({ tireId: '', brand: '', spec: '', vehicle: '', position: '' })

const columns = [
  { title: '轮胎编号', dataIndex: 'tireId', key: 'tireId' },
  { title: '品牌', dataIndex: 'brand', key: 'brand' },
  { title: '规格型号', dataIndex: 'spec', key: 'spec' },
  { title: '安装车辆', dataIndex: 'vehicle', key: 'vehicle' },
  { title: '安装位置', dataIndex: 'position', key: 'position' },
  { title: '已行驶(km)', dataIndex: 'mileage', key: 'mileage' },
  { title: '健康状态', dataIndex: 'healthStatus', key: 'healthStatus' },
  { title: '入库时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', tireId: 'TR-20250101001', brand: '米其林', spec: '27.00R49', vehicle: 'MK-001', position: '左前', mileage: '12,500', healthStatus: '良好', createTime: '2025-01-01' },
  { key: '2', tireId: 'TR-20250101002', brand: '米其林', spec: '27.00R49', vehicle: 'MK-001', position: '右前', mileage: '12,500', healthStatus: '良好', createTime: '2025-01-01' },
  { key: '3', tireId: 'TR-20250105001', brand: '普利司通', spec: '33.00R51', vehicle: 'MK-003', position: '左后', mileage: '8,200', healthStatus: '注意', createTime: '2025-01-05' },
  { key: '4', tireId: 'TR-20250105002', brand: '普利司通', spec: '33.00R51', vehicle: 'MK-003', position: '右后', mileage: '8,200', healthStatus: '良好', createTime: '2025-01-05' },
  { key: '5', tireId: 'TR-20250110001', brand: '固特异', spec: '40.00R57', vehicle: 'MK-007', position: '左前', mileage: '5,100', healthStatus: '异常', createTime: '2025-01-10' },
  { key: '6', tireId: 'TR-20250115001', brand: '米其林', spec: '27.00R49', vehicle: 'MK-012', position: '右前', mileage: '3,800', healthStatus: '良好', createTime: '2025-01-15' },
])

function resetForm() { Object.assign(form, { tireId: '', brand: '', spec: '', vehicle: '', position: '' }) }

function handleAdd() {
  isEdit.value = false; resetForm(); formVisible.value = true
}

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { tireId: record.tireId, brand: record.brand, spec: record.spec, vehicle: record.vehicle, position: record.position })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.tireId) { message.warning('请输入轮胎编号'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { ...form })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), ...form, mileage: '0', healthStatus: '良好', createTime: new Date().toISOString().slice(0, 10) })
    message.success('新增成功')
  }
  formVisible.value = false
}

function handleDetail(record: any) { currentRecord.value = record; detailVisible.value = true }

function handleDelete(record: any) {
  const idx = dataSource.findIndex(d => d.key === record.key)
  if (idx > -1) { dataSource.splice(idx, 1); message.success('删除成功') }
}

function handleExport() { showDevTip('导出') }
</script>
