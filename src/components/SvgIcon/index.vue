<template>
  <component
    v-if="tablerIconComponent"
    :is="tablerIconComponent"
    :class="tablerSvgClass"
    :color="color || undefined"
    :stroke="stroke"
    aria-hidden="true"
  />
  <svg v-else :class="svgClass" aria-hidden="true">
    <use :xlink:href="iconName" :fill="color" />
  </svg>
</template>

<script>
import { getTablerIcon } from './tablerIcons'

export default defineComponent({
  props: {
    iconClass: {
      type: String,
      default: ''
    },
    className: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      default: ''
    },
    stroke: {
      type: [Number, String],
      default: 1.75
    }
  },
  setup(props) {
    const tablerIconComponent = computed(() => getTablerIcon(props.iconClass))
    return {
      tablerIconComponent,
      iconName: computed(() => `#icon-${props.iconClass}`),
      svgClass: computed(() => {
        if (props.className) {
          return `svg-icon ${props.className}`
        }
        return 'svg-icon'
      }),
      tablerSvgClass: computed(() => {
        if (props.className) {
          return `svg-icon tabler-svg-icon ${props.className}`
        }
        return 'svg-icon tabler-svg-icon'
      })
    }
  }
})
</script>

<style scoped lang="scss">
.sub-el-icon,
.nav-icon {
  display: inline-block;
  font-size: 15px;
  margin-right: 12px;
  position: relative;
}

.svg-icon {
  width: 1em;
  height: 1em;
  position: relative;
  vertical-align: -2px;

  &:not(.tabler-svg-icon) {
    fill: currentColor;
  }

  &.tabler-svg-icon {
    vertical-align: -0.18em;
    flex-shrink: 0;
  }
}
</style>
