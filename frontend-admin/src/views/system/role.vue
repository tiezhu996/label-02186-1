<template>
  <div>
    <a-card title="角色管理">
      <template #extra>
        <a-button type="primary" @click="handleAdd">新增角色</a-button>
      </template>
      <a-table :columns="columns" :data-source="dataSource" size="small" :pagination="{ pageSize: 10 }">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-badge :status="record.status === '启用' ? 'success' : 'error'" :text="record.status" />
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleDetail(record)">详情</a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm title="确定删除该角色？" @confirm="handleDelete(record)" :disabled="record.builtIn">
                <a-button type="link" size="small" danger :disabled="record.builtIn">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="formVisible" :title="isEdit ? '编辑角色' : '新增角色'" @ok="handleFormOk" okText="确定" cancelText="取消" width="520px">
      <a-form :model="form" layout="vertical">
        <a-form-item label="角色名称" required><a-input v-model:value="form.roleName" placeholder="请输入角色名称" /></a-form-item>
        <a-form-item label="角色标识" required><a-input v-model:value="form.roleKey" placeholder="请输入角色标识" /></a-form-item>
        <a-form-item label="菜单权限">
          <a-checkbox-group v-model:value="form.permissions" :options="permissionOptions" />
        </a-form-item>
        <a-form-item label="备注"><a-textarea v-model:value="form.remark" placeholder="请输入备注" :rows="2" /></a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="detailVisible" title="角色详情" :footer="null" width="520px">
      <a-descriptions :column="1" bordered size="small" v-if="currentRecord">
        <a-descriptions-item label="角色名称">{{ currentRecord.roleName }}</a-descriptions-item>
        <a-descriptions-item label="角色标识">{{ currentRecord.roleKey }}</a-descriptions-item>
        <a-descriptions-item label="用户数">{{ currentRecord.userCount }}</a-descriptions-item>
        <a-descriptions-item label="菜单权限">{{ currentRecord.permissions }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ currentRecord.status }}</a-descriptions-item>
        <a-descriptions-item label="备注">{{ currentRecord.remark }}</a-descriptions-item>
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
const form = reactive({ roleName: '', roleKey: '', permissions: [] as string[], remark: '' })

const permissionOptions = [
  { label: '系统首页', value: '系统首页' },
  { label: '实时监测', value: '实时监测' },
  { label: '轮胎管理', value: '轮胎管理' },
  { label: '车辆管理', value: '车辆管理' },
  { label: '统计报表', value: '统计报表' },
  { label: '系统管理', value: '系统管理' },
]

const columns = [
  { title: '角色名称', dataIndex: 'roleName', key: 'roleName' },
  { title: '角色标识', dataIndex: 'roleKey', key: 'roleKey' },
  { title: '用户数', dataIndex: 'userCount', key: 'userCount' },
  { title: '菜单权限', dataIndex: 'permissions', key: 'permissions', ellipsis: true },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 180 },
]

const dataSource = reactive([
  { key: '1', roleName: '管理员', roleKey: 'admin', userCount: 1, permissions: '系统首页、实时监测、轮胎管理、车辆管理、统计报表、系统管理', status: '启用', remark: '拥有全部权限', createTime: '2024-01-01', builtIn: true },
  { key: '2', roleName: '操作员', roleKey: 'operator', userCount: 4, permissions: '系统首页、实时监测、轮胎管理、车辆管理', status: '启用', remark: '日常操作权限', createTime: '2024-01-01', builtIn: true },
  { key: '3', roleName: '访客', roleKey: 'guest', userCount: 0, permissions: '系统首页', status: '启用', remark: '仅查看首页', createTime: '2024-06-15', builtIn: false },
])

function resetForm() { Object.assign(form, { roleName: '', roleKey: '', permissions: [], remark: '' }) }

function handleAdd() { isEdit.value = false; resetForm(); formVisible.value = true }

function handleEdit(record: any) {
  isEdit.value = true; editKey = record.key
  Object.assign(form, { roleName: record.roleName, roleKey: record.roleKey, permissions: record.permissions.split('、'), remark: record.remark })
  formVisible.value = true
}

function handleFormOk() {
  if (!form.roleName || !form.roleKey) { message.warning('请填写必填项'); return }
  if (isEdit.value) {
    const item = dataSource.find(d => d.key === editKey)
    if (item) Object.assign(item, { roleName: form.roleName, roleKey: form.roleKey, permissions: form.permissions.join('、'), remark: form.remark })
    message.success('编辑成功')
  } else {
    dataSource.push({ key: Date.now().toString(), roleName: form.roleName, roleKey: form.roleKey, userCount: 0, permissions: form.permissions.join('、'), status: '启用', remark: form.remark, createTime: new Date().toISOString().slice(0, 10), builtIn: false })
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
