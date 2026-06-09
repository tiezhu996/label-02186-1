<template>
  <div>
    <a-card title="车辆列表">
      <template #extra>
        <a-space>
          <a-button type="primary" @click="handleAdd">新增车辆</a-button>
          <a-button @click="handleExport">导出</a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-badge :status="record.status === '运行中' ? 'processing' : record.status === '停放' ? 'default' : 'error'" :text="record.status" />
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定删除该车辆？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑车辆' : '新增车辆'" @ok="handleFormOk" okText="确定" cancelText="取消" width="520px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="车辆编号" required><a-input v-model:value="form.vehicleId" placeholder="请输入车辆编号" /></a-form-item>
        <a-form-item label="车辆型号"><a-input v-model:value="form.model" placeholder="请输入车辆型号" /></a-form-item>
        <a-form-item label="所属矿区"><a-input v-model:value="form.mine" placeholder="请输入所属矿区" /></a-form-item>
        <a-form-item label="驾驶员"><a-input v-model:value="form.driver" placeholder="请输入驾驶员" /></a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="车辆详情" :footer="null" width="520px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="车辆编号">{{ currentRecord.vehicleId }}</a-descriptions-item>
        <a-descriptions-item label="车辆型号">{{ currentRecord.model }}</a-descriptions-item>
        <a-descriptions-item label="所属矿区">{{ currentRecord.mine }}</a-descriptions-item>
        <a-descriptions-item label="驾驶员">{{ currentRecord.driver }}</a-descriptions-item>
        <a-descriptions-item label="轮胎数量">{{ currentRecord.tireCount }}</a-descriptions-item>
        <a-descriptions-item label="总里程">{{ currentRecord.totalMileage }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
        <a-descriptions-item label="注册时间">{{ currentRecord.createTime }}</a-descriptions-item>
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
const form = reactive({ vehicleId: '', model: '', mine: '', driver: '' })

const columns = [
  { title: '车辆编号', dataIndex: 'vehicleId', key: 'vehicleId' },
  { title: '车辆型号', dataIndex: 'model', key: 'model' },
  { title: '所属矿区', dataIndex: 'mine', key: 'mine' },
  { title: '驾驶员', dataIndex: 'driver', key: 'driver' },
  { title: '轮胎数量', dataIndex: 'tireCount', key: 'tireCount' },
  { title: '总里程(km)', dataIndex: 'totalMileage', key: 'totalMileage' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', vehicleId: 'MK-001', model: 'CAT 797F', mine: '白云鄂博矿区', driver: '赵大力', tireCount: 6, totalMileage: '45,200', status: '运行中', createTime: '2024-06-15' },
  { key: '2', vehicleId: 'MK-003', model: 'Komatsu 980E', mine: '白云鄂博矿区', driver: '钱进', tireCount: 6, totalMileage: '38,100', status: '运行中', createTime: '2024-07-20' },
  { key: '3', vehicleId: 'MK-005', model: 'CAT 797F', mine: '霍林河矿区', driver: '孙强', tireCount: 6, totalMileage: '52,800', status: '停放', createTime: '2024-03-10' },
  { key: '4', vehicleId: 'MK-007', model: 'Liebherr T284', mine: '霍林河矿区', driver: '李明', tireCount: 6, totalMileage: '29,600', status: '运行中', createTime: '2024-09-01' },
  { key: '5', vehicleId: 'MK-009', model: 'Komatsu 980E', mine: '白云鄂博矿区', driver: '周伟', tireCount: 6, totalMileage: '61,300', status: '维修中', createTime: '2024-01-08' },
  { key: '6', vehicleId: 'MK-012', model: 'CAT 797F', mine: '准格尔矿区', driver: '吴刚', tireCount: 6, totalMileage: '18,900', status: '运行中', createTime: '2024-11-22' },
])

function resetForm() { Object.assign(form, { vehicleId: '', model: '', mine: '', driver: '' }) }

function handleAdd() { isEdit.value = false; resetForm(); formVisible.value = true }

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { vehicleId: record.vehicleId, model: record.model, mine: record.mine, driver: record.driver })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.vehicleId) { message.warning('请输入车辆编号'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { ...form })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), ...form, tireCount: 0, totalMileage: '0', status: '停放', createTime: new Date().toISOString().slice(0, 10) })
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
