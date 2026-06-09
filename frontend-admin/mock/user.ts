import type { MockMethod } from 'vite-plugin-mock'

const tokens: Record<string, string> = {
  admin: 'token-admin-123456',
  operator: 'token-operator-789012',
}

const users: Record<string, any> = {
  'token-admin-123456': {
    id: 1,
    username: 'admin',
    name: '系统管理员',
    role: 'admin',
    avatar: '',
  },
  'token-operator-789012': {
    id: 2,
    username: 'operator',
    name: '操作员',
    role: 'operator',
    avatar: '',
  },
}

export default [
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }: any) => {
      const { username, password } = body
      const token = tokens[username]
      if (!token || password !== '123456') {
        return { code: 401, message: '用户名或密码错误', data: null }
      }
      return { code: 200, message: '登录成功', data: { token } }
    },
  },
  {
    url: '/api/auth/userinfo',
    method: 'get',
    response: ({ headers }: any) => {
      const token = (headers.authorization || '').replace('Bearer ', '')
      const user = users[token]
      if (!user) {
        return { code: 401, message: '未授权', data: null }
      }
      return { code: 200, message: 'ok', data: user }
    },
  },
] as MockMethod[]
