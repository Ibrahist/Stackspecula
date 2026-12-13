<!-- SPDX-License-Identifier: MIT -->
<template>
  <svg
    :viewBox="def.viewBox"
    :fill="def.stroke ? 'none' : 'currentColor'"
    :stroke="def.stroke ? 'currentColor' : 'none'"
    :stroke-width="def.stroke ? '2' : undefined"
    :stroke-linecap="def.stroke ? 'round' : undefined"
    :stroke-linejoin="def.stroke ? 'round' : undefined"
    :style="color ? { color } : undefined"
    aria-hidden="true"
    focusable="false"
    class="inline-block shrink-0"
  >
    <component
      :is="child.tag"
      v-for="(child, index) in def.children"
      :key="index"
      v-bind="child.attr"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { REACT_ICONS, type ReactIconDef, type ReactIconName } from '~/src/utils/reactIconsData'

const props = defineProps<{
  name: ReactIconName
  color?: string
}>()

const def = computed<ReactIconDef>(() => REACT_ICONS[props.name] ?? REACT_ICONS.LuCode)
</script>
