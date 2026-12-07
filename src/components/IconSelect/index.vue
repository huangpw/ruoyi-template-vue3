<template>
  <div class="icon-body">
    <el-input
      v-model="iconName"
      class="icon-search"
      clearable
      placeholder="请输入图标名称（如 home、user）"
      @clear="filterIcons"
      @input="filterIcons"
    >
      <template #suffix><el-icon class="el-input__icon"><Search /></el-icon></template>
    </el-input>

    <el-tabs v-model="activeTab" class="icon-tabs" @tab-change="handleTabChange">
      <el-tab-pane :label="`系统图标 (${localIcons.length})`" name="local" />
      <el-tab-pane :label="`Tabler 图标 (${allTablerIcons.length})`" name="tabler" />
    </el-tabs>

    <div class="icon-list">
      <div class="list-container">
        <div
          v-for="item in displayedIcons"
          :key="item.value"
          class="icon-item-wrapper"
          :title="item.value"
          @click="selectedIcon(item.value)"
        >
          <div :class="['icon-item', { active: activeIcon === item.value }]">
            <svg-icon :icon-class="item.value" class-name="icon" style="height: 18px; width: 18px;" />
            <span>{{ item.label }}</span>
          </div>
        </div>
        <div v-if="displayedIcons.length === 0" class="icon-empty">未找到匹配的图标</div>
      </div>
    </div>

    <div v-if="activeTab === 'tabler' && filteredTablerIcons.length > pageSize" class="icon-pagination">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="filteredTablerIcons.length"
        size="small"
        layout="prev, pager, next, total"
        :pager-count="5"
      />
    </div>
  </div>
</template>

<script setup>
import localIcons from './requireIcons'
import { TABLER_ICON_PREFIX, getTablerIconNames } from '@/components/SvgIcon/tablerIcons'

const props = defineProps({
  activeIcon: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['selected'])

const allTablerIcons = getTablerIconNames()
const iconName = ref('')
const activeTab = ref(props.activeIcon && props.activeIcon.startsWith(TABLER_ICON_PREFIX) ? 'tabler' : 'local')
const currentPage = ref(1)
const pageSize = 80

const filteredLocalIcons = computed(() => {
  const keyword = iconName.value.trim().toLowerCase()
  const list = keyword
    ? localIcons.filter(item => item.toLowerCase().includes(keyword))
    : localIcons
  return list.map(name => ({ label: name, value: name }))
})

const filteredTablerIcons = computed(() => {
  const keyword = iconName.value.trim().toLowerCase().replace(/[-_\s]/g, '')
  const list = keyword
    ? allTablerIcons.filter(item => item.toLowerCase().includes(keyword))
    : allTablerIcons
  return list.map(name => ({
    label: name.replace(/^Icon/, ''),
    value: `${TABLER_ICON_PREFIX}${name}`
  }))
})

const displayedIcons = computed(() => {
  if (activeTab.value === 'local') {
    return filteredLocalIcons.value
  }
  const start = (currentPage.value - 1) * pageSize
  return filteredTablerIcons.value.slice(start, start + pageSize)
})

function filterIcons() {
  currentPage.value = 1
}

function handleTabChange() {
  currentPage.value = 1
}

function selectedIcon(name) {
  emit('selected', name)
  document.body.click()
}

function reset() {
  iconName.value = ''
  currentPage.value = 1
  activeTab.value = props.activeIcon && props.activeIcon.startsWith(TABLER_ICON_PREFIX) ? 'tabler' : 'local'
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.icon-body {
  width: 100%;
  padding: 10px;

  .icon-search {
    position: relative;
    margin-bottom: 6px;
  }

  .icon-tabs {
    :deep(.el-tabs__header) {
      margin-bottom: 8px;
    }
    :deep(.el-tabs__item) {
      height: 32px;
      line-height: 32px;
      font-size: 13px;
    }
  }

  .icon-list {
    height: 360px;
    overflow: auto;

    .list-container {
      display: flex;
      flex-wrap: wrap;

      .icon-item-wrapper {
        width: calc(100% / 4);
        height: 32px;
        line-height: 32px;
        cursor: pointer;
        display: flex;

        .icon-item {
          display: flex;
          align-items: center;
          max-width: 100%;
          height: 100%;
          padding: 0 6px;

          &:hover {
            background: #ececec;
            border-radius: 5px;
          }

          .icon {
            flex-shrink: 0;
          }

          span {
            display: inline-block;
            padding-left: 4px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 13px;
          }
        }

        .icon-item.active {
          background: #ececec;
          border-radius: 5px;
        }
      }

      .icon-empty {
        width: 100%;
        text-align: center;
        color: #909399;
        padding: 40px 0;
        font-size: 13px;
      }
    }
  }

  .icon-pagination {
    display: flex;
    justify-content: flex-end;
    padding-top: 8px;
    border-top: 1px solid var(--el-border-color-lighter);
  }
}
</style>
