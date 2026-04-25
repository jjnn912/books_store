<template>
  <div ref="chartRef" class="map-chart"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
// 引入本地地图文件
import chinaJson from '../../assets/map/china.json';

const chartRef = ref(null);

onMounted(() => {
  echarts.registerMap('china', chinaJson);

  const myChart = echarts.init(chartRef.value);
  const option = {
    backgroundColor: '#071024',
    tooltip: { trigger: 'item' },
    geo: {
      map: 'china',
      roam: false,
      itemStyle: {
        areaColor: '#0c1a36',
        borderColor: '#1ab0ff',
      },
      emphasis: {
        areaColor: '#0059ff',
      },
    },
    series: [
      {
        type: 'map',
        geoIndex: 0,
        data: [
          { name: '北京', value: 3210 },
          { name: '上海', value: 4120 },
          { name: '广东', value: 5680 },
        ],
      },
    ],
  };
  myChart.setOption(option);
  
});
</script>

<style scoped>
.map-chart {
  width: 100%;
  height: 100%;
}
</style>