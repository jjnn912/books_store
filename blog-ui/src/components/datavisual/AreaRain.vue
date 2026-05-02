<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
// import {getWeatherAreaRain} from '../../api/weather/weath'
const chartRef = ref(null);

//接口请求
// const getAreaRainData = async () => {
//     let res = await getWeatherAreaRain()
// }

onMounted(() => {
  const myChart = echarts.init(chartRef.value);

  //调用接口数据
  // let areaRainData = getAreaRainData()
  const areaRainData = [
          { name: '西湖区', value: 20 },
          { name: '余杭区', value: 5 },
          { name: '临安区', value: 8 },
          { name: '萧山区', value: 10 },
          { name: '拱墅区', value: 10 },
          { name: '上城区', value: 7 },
          { name: '下城区', value: 24 },
          { name: '江干区', value: 12 },
          { name: '滨江区', value: 4}
        ];

  myChart.setOption({
    title:{ text: '杭州各区域一周降水量占比', left: 'center', textStyle: { color: '#fff' } },
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        data: areaRainData,
        label: { color: '#fff' },
      },
    ],
  });
});
</script>

<style scoped>
.chart {
  height: 280px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
}
</style>