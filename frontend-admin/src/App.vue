<template>
  <a-config-provider :theme="{ token: { colorPrimary: '#1677ff' } }" :locale="zhCN">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import zhCN from 'ant-design-vue/es/locale/zh_CN'
</script>
