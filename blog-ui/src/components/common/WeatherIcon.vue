<template>
  <Icon :name="iconName" :size="size" :color="iconColor" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps<{
  type: string
  size?: number
}>()

// 后端返回的天气类型 → Element 图标名
const iconName = computed(() => {
  const map: Record<string, string> = {
    sunny: 'Sunny',
    clear: 'Sunny',
    cloudy: 'Cloudy',
    partlycloudy: 'PartlyCloudy',
    overcast: 'Cloudy',
    rain: 'Pouring',
    drizzle: 'Drizzling',
    snow: 'Snowy',
    thunder: 'Lightning',
    night: 'Moon',
    moon: 'MoonNight',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    fog: 'Fog'
  }
  return map[props.type?.toLowerCase()] || 'Sunny'
})

// 自动配色
const iconColor = computed(() => {
  const map: Record<string, string> = {
    sunny: '#F59E0B',
    cloudy: '#94A3B8',
    rain: '#3B82F6',
    snow: '#E2E8F0',
    thunder: '#7C3AED',
    night: '#475569'
  }
  return map[props.type?.toLowerCase()] || ''
})
</script>