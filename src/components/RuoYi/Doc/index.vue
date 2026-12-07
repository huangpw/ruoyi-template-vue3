<template>
  <div @click="goto">
    <svg-icon icon-class="tabler:IconHelpCircle" :stroke="2.2" />
  </div>
</template>

<script setup>
const url = ref('http://doc.ruoyi.vip/ruoyi-vue')

function goto() {
  window.open(url.value)
}
</script>