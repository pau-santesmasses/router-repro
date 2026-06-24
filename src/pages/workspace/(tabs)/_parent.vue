<script setup lang="ts">
definePage({
  meta: {
    file: 'workspace/(tabs)/_parent.vue'
  }
})
</script>

<template>
  <nav>
    <RouterLink to="/workspace/tab-1">Tab 1</RouterLink>
    <RouterLink to="/workspace/tab-2">Tab 2</RouterLink>
  </nav>
  <RouterView />
</template>

