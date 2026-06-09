import { Modal } from 'ant-design-vue'

/**
 * 功能未开发提示（使用 Ant Design Modal，禁止原生弹框）
 */
export function showDevTip(featureName?: string) {
  Modal.info({
    title: '提示',
    content: featureName ? `「${featureName}」功能正在开发中，敬请期待。` : '该功能正在开发中，敬请期待。',
    okText: '知道了',
  })
}
