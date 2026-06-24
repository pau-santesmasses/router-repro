<script setup lang="ts">
definePage({
  meta: {
    file: 'workspace/(tabs)/tab-1.vue'
  }
})
</script>

<template>
  <h1>Tab 1</h1>
  <RouterLink to="untabbed">Go to Untabbed page</RouterLink>
</template>