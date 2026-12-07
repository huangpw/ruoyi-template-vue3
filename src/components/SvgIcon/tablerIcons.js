import * as TablerIcons from '@tabler/icons-vue'

export const TABLER_ICON_PREFIX = 'tabler:'

const tablerIconMap = Object.create(null)
const tablerIconNames = []

for (const [key, value] of Object.entries(TablerIcons)) {
  if (/^Icon[A-Z0-9]/.test(key) && (typeof value === 'function' || (typeof value === 'object' && value !== null))) {
    tablerIconMap[key] = value
    tablerIconNames.push(key)
  }
}

/**
 * 将带前缀、kebab-case 或组件名规范化为 @tabler/icons-vue 导出名
 * 例：'tabler:IconHome' / 'tabler:home' / 'IconHome' -> 'IconHome'
 */
function normalizeTablerIconName(rawName) {
  if (!rawName || typeof rawName !== 'string') return ''
  const name = rawName.startsWith(TABLER_ICON_PREFIX)
    ? rawName.slice(TABLER_ICON_PREFIX.length)
    : rawName
  if (tablerIconMap[name]) return name
  const pascal = name
    .replace(/^icon[-_]?/i, '')
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  const candidate = `Icon${pascal}`
  return tablerIconMap[candidate] ? candidate : ''
}

/**
 * 判断图标名称是否为 Tabler 图标
 */
export function isTablerIcon(name) {
  if (!name || typeof name !== 'string') return false
  if (name.startsWith(TABLER_ICON_PREFIX)) {
    return Boolean(normalizeTablerIconName(name))
  }
  return Boolean(tablerIconMap[name])
}

/**
 * 获取 Tabler 图标对应的 Vue 组件
 */
export function getTablerIcon(name) {
  const normalized = normalizeTablerIconName(name)
  return normalized ? tablerIconMap[normalized] : null
}

/**
 * 获取所有 Tabler 图标组件名称列表
 */
export function getTablerIconNames() {
  return tablerIconNames
}

/**
 * Vue 插件：全局注册 Tabler 图标组件，支持模板直接使用 <IconHome /> 或 icon="IconHome"
 */
export default {
  install: (app) => {
    for (const name of tablerIconNames) {
      app.component(name, tablerIconMap[name])
    }
  }
}
