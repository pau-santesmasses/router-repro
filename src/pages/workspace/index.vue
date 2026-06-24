<template>
  <div>
    <!-- this page is a redirect -->
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';

definePage({
  meta: {
    file: 'workspace/index.vue'
  }
})

const router = useRouter()
Math.random() > 0.5 ? router.replace('/workspace/tab-1') : router.replace('/workspace/tab-2')

</script>