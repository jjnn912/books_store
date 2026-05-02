<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { ref,reactive, onMounted } from 'vue';
import * as echarts from 'echarts';

const chartRef = ref(null);

const areaData = reactive([{
  id:1,
  area:'金华市'
 },{
  id:2,
  area:'宁波市'
 },{
  id:3,
  area:'杭州市'
 },{
  id:4,
  area:'衢州市'
 },{
  id:5,
  area:'台州市'
 }]);

 const xdata = areaData.map(item => item.area);


onMounted(() => {
  const myChart = echarts.init(chartRef.value);
  var option;
  option = {
    title: {
      text: '浙江省优良适居人口排行',
      textStyle: {
          color:'#fff'
      }
    },
    xAxis: {
      type: 'category',
      data: xdata,
      axisLabel: {
          color: '#fff'
      }
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'bar'
      }
    ]
  };
  option && myChart.setOption(option);
});

</script>

<style scoped>
.chart {
  height: 280px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
}
/* .rank {
  padding: 14px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
  height: 220px;
} */
/* h3 {
  font-size: 16px;
  color: #00ccff;
  margin: 0 0 10px 0;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
  color: #e6f7ff;
}
li {
  padding: 6px 0;
  font-size: 14px;
} */
</style>