/**
 * 获取北京时间（UTC+8）
 */
export function getBeijingTime(): Date {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  return new Date(utc + 8 * 3600000)
}

/**
 * 格式化为北京时间字符串
 */
export function formatBeijingTime(date?: Date | string | number, fmt = 'YYYY-MM-DD HH:mm:ss'): string {
  const d = date ? new Date(date) : new Date()
  const utc = d.getTime() + d.getTimezoneOffset() * 60000
  const bjDate = new Date(utc + 8 * 3600000)

  const map: Record<string, number> = {
    YYYY: bjDate.getFullYear(),
    MM: bjDate.getMonth() + 1,
    DD: bjDate.getDate(),
    HH: bjDate.getHours(),
    mm: bjDate.getMinutes(),
    ss: bjDate.getSeconds(),
  }

  return fmt.replace(/YYYY|MM|DD|HH|mm|ss/g, (match) =>
    String(map[match]).padStart(match.length, '0')
  )
}
