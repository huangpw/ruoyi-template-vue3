<template>
  <div class="icon-dialog">
    <el-dialog v-model="value" width="980px" :close-on-click-modal="false" :modal-append-to-body="false" @open="onOpen"
      @close="onClose">
      <template #header>
        <div class="dialog-header">
          <span>选择图标</span>
          <el-input v-model="key" size="small" :style="{ width: '260px', marginLeft: '12px' }" placeholder="请输入图标名称"
            prefix-icon="Search" clearable />
        </div>
      </template>
      <el-tabs v-model="activeTab" class="icon-tabs" @tab-change="currentPage = 1">
        <el-tab-pane :label="`Element Plus (${elementIcons.length})`" name="element" />
        <el-tab-pane :label="`Tabler 图标 (${tablerIcons.length})`" name="tabler" />
      </el-tabs>
      <ul class="icon-ul">
        <li v-for="icon in displayedList" :key="icon" :class="active === icon ? 'active-item' : ''" @click="onSelect(icon)">
          <div class="icon-cell">
            <el-icon :size="30">
              <component :is="icon" />
            </el-icon>
            <div class="icon-name" :title="icon">{{ icon }}</div>
          </div>
        </li>
      </ul>
      <div v-if="activeTab === 'tabler' && filteredList.length > pageSize" class="icon-pagination">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="filteredList.length"
          layout="prev, pager, next, total"
          background
        />
      </div>
    </el-dialog>
  </div>
</template>
<script setup>
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { getTablerIconNames } from '@/components/SvgIcon/tablerIcons'

const elementIcons = Object.keys(ElementPlusIconsVue)
const tablerIcons = getTablerIconNames()

const activeTab = ref('element')
const key = ref('')
const active = ref('')
const currentPage = ref(1)
const pageSize = 60
const emit = defineEmits(['select'])
const value = defineModel()

const filteredList = computed(() => {
  const source = activeTab.value === 'element' ? elementIcons : tablerIcons
  const keyword = key.value.trim().toLowerCase().replace(/[-_\s]/g, '')
  if (!keyword) return source
  return source.filter(name => name.toLowerCase().includes(keyword))
})

const displayedList = computed(() => {
  if (activeTab.value === 'element') return filteredList.value
  const start = (currentPage.value - 1) * pageSize
  return filteredList.value.slice(start, start + pageSize)
})

watch(key, () => {
  currentPage.value = 1
})

function onOpen() { }
function onClose() { }
function onSelect(icon) {
  active.value = icon
  emit('select', icon)
  value.value = false
}
</script>
<style lang="scss" scoped>
.dialog-header {
  display: flex;
  align-items: center;
}

.icon-tabs {
  margin-bottom: 8px;
}

.icon-ul {
  margin: 0;
  padding: 0;
  font-size: 0;

  li {
    list-style-type: none;
    text-align: center;
    font-size: 13px;
    display: inline-flex;
    width: 16.66%;
    box-sizing: border-box;
    height: 108px;
    padding: 6px;
    cursor: pointer;
    overflow: hidden;
    align-items: center;
    justify-content: center;

    &:hover {
      background: #f2f2f2;
    }

    &.active-item {
      background: #e1f3fb;
      color: #7a6df0;
    }

    .icon-cell {
      width: 100%;
      overflow: hidden;
    }

    .icon-name {
      margin-top: 6px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 0 4px;
    }
  }
}

.icon-pagination {
  display: flex;
  justify-content: flex-end;
  padding: 12px 0 4px;
}

.icon-dialog {
  :deep() {
    .el-dialog {
      border-radius: 8px;
      margin-bottom: 0;
      margin-top: 4vh !important;
      display: flex;
      flex-direction: column;
      max-height: 92vh;
      overflow: hidden;
      box-sizing: border-box;

      .el-dialog__header {
        padding-top: 14px;
      }

      .el-dialog__body {
        margin: 0 20px 20px 20px;
        padding: 0;
        overflow: auto;
      }
    }
  }
}
</style>
