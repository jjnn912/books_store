<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const chartRef = ref(null);

onMounted(() => {
  const myChart = echarts.init(chartRef.value);
  myChart.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    series: [
      {
        title:{ text: '图书类别', left: 'center', textStyle: { color: '#fff' } },
        type: 'pie',
        radius: ['40%', '70%'],
        data: [
          { name: '文学小说', value: 35 },
          { name: '科技编程', value: 25 },
          { name: '历史传记', value: 18 },
          { name: '经济管理', value: 12 },
          { name: '其他', value: 10 },
        ],
        label: { color: '#fff' },
      },
    ],
  });
});
</script>

<style scoped>
.chart {
  height: 240px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
}
</style>