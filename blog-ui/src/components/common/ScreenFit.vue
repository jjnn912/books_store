<template>
  <div class="screen-fit" ref="wrapRef">
    <div class="screen-content" ref="contentRef" :style="contentStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

// 设计稿尺寸（可改）
const designWidth = 1920
const designHeight = 1080

const wrapRef = ref(null)    // 外层容器（全屏）
const contentRef = ref(null)  // 内容容器（固定设计稿大小）
const scale = ref(1)         // 当前缩放比例

// 内容样式
const contentStyle = reactive({
  width: `${designWidth}px`,
  height: `${designHeight}px`,
  transform: 'scale(1)',
  transformOrigin: 'center center',
})

// ======================================
// 1. 自动适配：根据窗口大小自动计算缩放
// ======================================
function autoScale() {
  const w = wrapRef.value.clientWidth
  const h = wrapRef.value.clientHeight

  // 计算等比缩放
  const scaleX = w / designWidth
  const scaleY = h / designHeight
  scale.value = Math.min(scaleX, scaleY)

  // 应用缩放
  contentStyle.transform = `scale(${scale.value})`
}

// ======================================
// 2. 手动缩放：鼠标滚轮控制放大/缩小
// ======================================
// function handleWheel(e) {
//   e.preventDefault() // 阻止页面滚动

//   // 滚轮向上 → 放大；向下 → 缩小
//   if (e.deltaY < 0) {
//     scale.value += 0.1
//   } else {
//     scale.value -= 0.1
//   }

//   // 限制缩放范围（0.5 ~ 3 倍）
//   scale.value = Math.max(0.5, Math.min(3, scale.value))
//   contentStyle.transform = `scale(${scale.value})`
// }

// ======================================
// 生命周期
// ======================================
onMounted(() => {
  autoScale()
  window.addEventListener('resize', autoScale)
  // wrapRef.value.addEventListener('wheel', handleWheel)
})

onUnmounted(() => {
  window.removeEventListener('resize', autoScale)
  // wrapRef.value?.removeEventListener('wheel', handleWheel)
})
</script>

<style scoped>
.screen-fit {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f7fa;
}
.screen-content {
  position: relative;
  flex-shrink: 0;
}

 
.el-scrollbar__bar,
.el-table__body-wrapper::-webkit-scrollbar {
  display: none !important;
}
</style>