<template>
  <div class="login-page">
    <div class="login-left">
      <div class="brand-area">
        <div class="brand-icon">
          <svg viewBox="0 0 48 48" width="56" height="56" fill="none">
            <circle cx="24" cy="24" r="22" stroke="#fff" stroke-width="2" fill="rgba(255,255,255,0.15)" />
            <circle cx="24" cy="24" r="10" stroke="#fff" stroke-width="2" fill="none" />
            <circle cx="24" cy="24" r="3" fill="#fff" />
            <line x1="24" y1="2" x2="24" y2="10" stroke="#fff" stroke-width="1.5" />
            <line x1="24" y1="38" x2="24" y2="46" stroke="#fff" stroke-width="1.5" />
            <line x1="2" y1="24" x2="10" y2="24" stroke="#fff" stroke-width="1.5" />
            <line x1="38" y1="24" x2="46" y2="24" stroke="#fff" stroke-width="1.5" />
          </svg>
        </div>
        <h1 class="brand-title">矿用卡车轮胎智能监测及管理系统</h1>
        <p class="brand-desc">MJD OTR Health Management System</p>
        <div class="brand-features">
          <div class="feature-item">
            <div class="feature-dot" />
            <span>实时胎压温度监测</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot" />
            <span>智能报警与预警</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot" />
            <span>轮胎全生命周期管理</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot" />
            <span>数据分析与报表</span>
          </div>
        </div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-form-wrapper">
        <h2 class="form-title">欢迎登录</h2>
        <p class="form-subtitle">请输入您的账号信息</p>
        <a-form :model="form" @finish="handleLogin" layout="vertical" class="login-form">
          <a-form-item name="username" :rules="[
            { required: true, message: '请输入用户名' },
            { min: 2, max: 20, message: '用户名长度为2-20个字符' },
          ]">
            <a-input v-model:value="form.username" placeholder="用户名" size="large" :maxlength="20">
              <template #prefix><UserOutlined style="color: #bfbfbf" /></template>
            </a-input>
          </a-form-item>
          <a-form-item name="password" :rules="[
            { required: true, message: '请输入密码' },
            { min: 6, max: 20, message: '密码长度为6-20个字符' },
          ]">
            <a-input-password v-model:value="form.password" placeholder="密码" size="large" :maxlength="20">
              <template #prefix><LockOutlined style="color: #bfbfbf" /></template>
            </a-input-password>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" html-type="submit" :loading="loading" block size="large" class="login-btn">
              登 录
            </a-button>
          </a-form-item>
        </a-form>
      </div>
      <div class="login-footer">© 2025 MJD OTR Health Management System</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue'
import { useUserStore } from '@/store/user'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)
const form = reactive({ username: '', password: '' })

async function handleLogin() {
  loading.value = true
  try {
    await userStore.login(form.username, form.password)
    await userStore.getUserInfo()
    await userStore.getMenus()
    message.success('登录成功')
    router.push('/dashboard')
  } catch (e: any) {
    message.error(e?.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1a3a5c 0%, #1677ff 50%, #36cfc9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  position: relative;
  overflow: hidden;
}

.login-left::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 70%, rgba(255,255,255,0.08) 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 50%);
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-20px, -20px); }
}

.brand-area {
  position: relative;
  z-index: 1;
  color: #fff;
  max-width: 400px;
}

.brand-icon {
  margin-bottom: 32px;
}

.brand-title {
  font-size: 28px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
  line-height: 1.4;
}

.brand-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 1px;
  margin-bottom: 48px;
}

.brand-features {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
}

.feature-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  flex-shrink: 0;
}

.login-right {
  width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  background: #fff;
}

.login-form-wrapper {
  width: 100%;
  max-width: 360px;
}

.form-title {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.form-subtitle {
  font-size: 14px;
  color: #8c8c8c;
  margin-bottom: 40px;
}

.login-form :deep(.ant-input-affix-wrapper) {
  border-radius: 8px;
  height: 48px;
}

.login-form :deep(.ant-input-affix-wrapper input) {
  height: 100%;
}

.login-btn {
  height: 48px;
  border-radius: 8px;
  font-size: 16px;
  margin-top: 8px;
}

.login-footer {
  position: absolute;
  bottom: 24px;
  font-size: 12px;
  color: #bfbfbf;
}
</style>
