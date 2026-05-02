<template>
    <div ref="temRef" class="chart-line" ></div>
</template>

<script setup>
import { ref,onMounted } from 'vue';
import * as echarts from 'echarts';

// import {getWeatherTem} from '../../api/weather/weath'


const temRef = ref(null);

//接口请求
// const getTemData = async () => {
//     let res = await getWeatherTem()
// }

onMounted(() => {
    var chartDom = temRef.value;
    var myChart = echarts.init(chartDom);
    var option;
    //调用接口数据
    // let temData = getTemData()
    // const ydataMax = temData.ydataMax;
    // const ydataMin = temData.ydataMin;

    const ydataMax = [10, 11, 13, 11, 12, 12, 9];
    const ydataMin = [1, -2, 2, 5, 3, 2, 0];

    // 指定图表的配置项和数据
    option = {
        title: {
            text: '临安区未来一周气温变化',
            textStyle: {
                color:'#fff'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {},
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            axisLabel: {
                color: '#fff'
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                formatter: '{value} °C'
            }
        },
        grid: {
            left: '3%'
        },
        series: [
            {
            name: '最高温',
            type: 'line',
            data: ydataMax,
            axixLabel: {
                color: '#fff'
            },
            markPoint: {
                data: [
                { type: 'max', name: '最高温' },
                { type: 'min', name: '最低温' }
                ]
            },
            // markLine: {
            //     data: [{ type: 'average', name: 'Avg' }]
            // }
            },
            {
            name: '最低温',
            type: 'line',
            data: ydataMin,
            markPoint: {
                data: [{ name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },{
                type: 'max',
                    name: '最高点'
                }]
            },
            // markLine: {
            //     data: [
            //     { type: 'average', name: 'Avg' },
            //     [
            //         {
            //             symbol: 'none',
            //             x: '90%',
            //             yAxis: 'max'
            //         },
            //         {
            //         symbol: 'circle',
            //         label: {
            //             position: 'start',
            //             formatter: 'Max'
            //         },
            //         type: 'max',
            //         name: '最高点'
            //         }
            //     ]
            //     ]
            // }
            }
        ]
    };
    option && myChart.setOption(option);
})

</script>

<style scoped>
.chart-line {
  height: 320px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
}
</style>
