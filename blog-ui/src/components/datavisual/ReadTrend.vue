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
    title: { text: '活跃度趋势', left: 'center', textStyle: { color: '#fff' } },
    backgroundColor: 'transparent',
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLabel: { color: '#fff' },
    },
    yAxis: { axisLabel: { color: '#fff' } },
    series: [
      {
        type: 'line',
        data: [1200, 1350, 1500, 1800, 2200, 2680],
        lineStyle: { color: '#00ccff' },
        areaStyle: { color: 'rgba(0,180,255,0.2)' },
      },
    ],
  });
});
</script>

<style scoped>
.chart {
  height: 220px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
}
</style>