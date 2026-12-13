<!-- SPDX-License-Identifier: MIT -->
<template>
  <div
    class="min-h-screen w-full overflow-x-hidden bg-slate-100/90 text-wnx-text font-sans sm:px-4 md:px-6"
  >
    <div
      class="min-h-screen w-full max-w-6xl mx-auto bg-wnx-bg sm:shadow-wnx-md sm:border-x border-wnx-border/80 flex flex-col"
    >
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()

onMounted(async () => {
  await store.hydrate()
})
</script>
