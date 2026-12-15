<!-- SPDX-License-Identifier: MIT -->
<template>
  <div
    v-if="inExtension"
    class="wnx-ext-mode bg-wnx-bg text-wnx-text font-sans overflow-x-clip"
    :class="isExtensionPopup ? 'w-[760px] min-h-[480px]' : 'min-h-screen w-full'"
  >
    <NuxtPage v-if="route.path === '/popup' || route.path === '/options'" />
  </div>
  <div
    v-else
    class="min-h-screen w-full overflow-x-clip bg-slate-100/90 text-wnx-text font-sans sm:px-4 md:px-6"
  >
    <div
      class="min-h-screen w-full max-w-6xl mx-auto bg-wnx-bg sm:shadow-wnx-md sm:border-x border-wnx-border/80 flex flex-col"
    >
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isBrowserExtensionContext } from '~/src/utils/env'
import { useExtensionStore } from '~/stores/extension'

const route = useRoute()
const router = useRouter()
const store = useExtensionStore()

const inExtension = isBrowserExtensionContext()
const isExtensionPopup = computed(() => inExtension && route.path !== '/options')

if (inExtension && route.path !== '/options' && route.path !== '/popup') {
  void router.replace('/popup')
}

watch(
  () => route.path,
  (path) => {
    if (inExtension && path !== '/options' && path !== '/popup') {
      void router.replace('/popup')
    }
  },
)

onMounted(async () => {
  if (inExtension && route.path !== '/options' && route.path !== '/popup') {
    await router.replace('/popup')
  }
  await store.hydrate()
})
</script>
