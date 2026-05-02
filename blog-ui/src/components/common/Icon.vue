<template>
  <el-icon :size="size" :color="color">
    <component :is="name" />
  </el-icon>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: string
  size?: number
  color?: string
}>()
</script>