<template>
  <div @click="goto">
    <svg-icon icon-class="tabler:IconBrandGithub" :stroke="2.2" />
  </div>
</template>

<script setup>
const url = ref('https://gitee.com/y_project/RuoYi-Vue')

function goto() {
  window.open(url.value)
}
</script>
