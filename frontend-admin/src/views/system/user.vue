<template>
  <div>
    <a-card title="用户管理">
      <template #extra>
        <a-button type="primary" @click="handleAdd">新增用户</a-button>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-badge :status="record.status === '启用' ? 'success' : 'error'" :text="record.status" />
          </template>
          <template v-if="column.key === 'role'">
            <a-tag :color="record.role === '管理员' ? 'blue' : 'green'">{{ record.role }}</a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定删除该用户？" @confirm="handleDelete(record)">
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑用户' : '新增用户'" @ok="handleFormOk" okText="确定" cancelText="取消" width="480px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="用户名" required><a-input v-model:value="form.username" placeholder="请输入用户名" /></a-form-item>
        <a-form-item label="姓名" required><a-input v-model:value="form.name" placeholder="请输入姓名" /></a-form-item>
        <a-form-item label="手机号"><a-input v-model:value="form.phone" placeholder="请输入手机号" /></a-form-item>
        <a-form-item label="角色" required>
          <a-select v-model:value="form.role" placeholder="请选择角色">
            <a-select-option value="管理员">管理员</a-select-option>
            <a-select-option value="操作员">操作员</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="状态">
          <a-switch v-model:checked="form.enabled" checked-children="启用" un-checked-children="禁用" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="用户详情" :footer="null" width="500px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="用户名">{{ currentRecord.username }}</a-descriptions-item>
        <a-descriptions-item label="姓名">{{ currentRecord.name }}</a-descriptions-item>
        <a-descriptions-item label="手机号">{{ currentRecord.phone }}</a-descriptions-item>
        <a-descriptions-item label="角色">{{ currentRecord.role }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
        <a-descriptions-item label="最后登录">{{ currentRecord.lastLogin }}</a-descriptions-item>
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
const isEdit = ref(false)
const currentRecord = ref<any>(null)
let editKey = ''
const form = reactive({ username: '', name: '', phone: '', role: '', enabled: true })

const columns = [
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '手机号', dataIndex: 'phone', key: 'phone' },
  { title: '角色', dataIndex: 'role', key: 'role' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '最后登录', dataIndex: 'lastLogin', key: 'lastLogin' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', username: 'admin', name: '系统管理员', phone: '138****0001', role: '管理员', status: '启用', lastLogin: '2025-02-27 08:30', createTime: '2024-01-01' },
  { key: '2', username: 'operator', name: '操作员', phone: '138****0002', role: '操作员', status: '启用', lastLogin: '2025-02-26 17:00', createTime: '2024-01-15' },
  { key: '3', username: 'zhangsan', name: '张三', phone: '139****1234', role: '操作员', status: '启用', lastLogin: '2025-02-25 09:15', createTime: '2024-03-20' },
  { key: '4', username: 'lisi', name: '李四', phone: '137****5678', role: '操作员', status: '启用', lastLogin: '2025-02-24 14:20', createTime: '2024-05-10' },
  { key: '5', username: 'wangwu', name: '王五', phone: '136****9012', role: '操作员', status: '禁用', lastLogin: '2025-01-15 10:00', createTime: '2024-06-01' },
])

function resetForm() { Object.assign(form, { username: '', name: '', phone: '', role: '', enabled: true }) }

function handleAdd() { isEdit.value = false; resetForm(); formVisible.value = true }

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { username: record.username, name: record.name, phone: record.phone, role: record.role, enabled: record.status === '启用' })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.username || !form.name || !form.role) { message.warning('请填写必填项'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { username: form.username, name: form.name, phone: form.phone, role: form.role, status: form.enabled ? '启用' : '禁用' })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), username: form.username, name: form.name, phone: form.phone, role: form.role, status: form.enabled ? '启用' : '禁用', lastLogin: '-', createTime: new Date().toISOString().slice(0, 10) })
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
