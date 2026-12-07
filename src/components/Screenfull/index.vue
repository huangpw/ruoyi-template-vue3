<template>
  <div @click="toggle">
    <svg-icon :icon-class="isFullscreen ? 'tabler:IconMinimize' : 'tabler:IconMaximize'" :stroke="2.2" />
  </div>
</template>

<script setup>
import { useFullscreen } from '@vueuse/core'

const { isFullscreen, toggle } = useFullscreen()
</script>

<style lang='scss' scoped>
.screenfull-svg {
  display: inline-block;
  cursor: pointer;
  fill: #5a5e66;
  width: 20px;
  height: 20px;
  vertical-align: 10px;
}
</style>