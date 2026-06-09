import axios from 'axios'
import { message } from 'ant-design-vue'
import router from '@/router'

const request = axios.create({
  baseURL: '',
  timeout: 10000,
})

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code !== 200) {
      message.error(res.message || '请求失败')
      if (res.code === 401) {
        localStorage.removeItem('token')
        router.push('/login')
      }
      return Promise.reject(new Error(res.message))
    }
    return res
  },
  (error) => {
    if (error.code === 'ECONNABORTED') {
      message.error('请求超时，请检查网络后重试')
    } else if (!error.response) {
      message.error('网络连接异常，请检查网络设置')
    } else {
      const status = error.response.status
      const msgMap: Record<number, string> = {
        400: '请求参数有误',
        403: '没有权限访问该资源',
        404: '请求的资源不存在',
        500: '服务器内部错误，请稍后重试',
        502: '网关错误，请稍后重试',
        503: '服务暂时不可用，请稍后重试',
      }
      message.error(msgMap[status] || `请求失败（${status}）`)
    }
    return Promise.reject(error)
  }
)

export default request
