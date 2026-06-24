<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink :to="{ name: '/(home)' }">Home</RouterLink>
    <RouterLink :to="{ name: '/workspace/' }">Workspace</RouterLink>
  </nav>
  <RouterView />
</template>
