<template>
  <div class="chart-box">
    <div ref="chartRef" class="map-chart"></div>
    <!-- 加载中遮罩层 -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <div class="loading-text">地图加载中...</div>
    </div>
    <div v-if="showBackBtn" class="back-btn" @click="goBack">← 返回上一级</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)
let myChart = null
const loading = ref(true) // 加载状态
// 地图层级栈，用于返回上一级
const mapStack = ref([])
const showBackBtn = ref(false)

// 阿里云地图API的请求函数
async function fetchAliyunGeoJSON(adcode) {
  // adcode是行政区划编码，浙江省是330000，杭州市是330100，以此类推
  const url = `https://geo.datav.aliyun.com/areas_v3/bound/${adcode}_full.json`
  const res = await fetch(url)
  return await res.json()
}

// 初始化浙江省地图
async function initChinaMap(weather) {
   loading.value = true // 开启loading
  // 先注册全国地图（也可以用阿里云的100000_full.json）
  const zhejiangJson = await fetchAliyunGeoJSON('330000')
  echarts.registerMap('zhejiang', zhejiangJson)
  
  mapStack.value = [{ name: 'zhejiang', adcode: '330000' }]
  showBackBtn.value = false

   //  配置geo+天气映射
  const option = getOption(weather)
  myChart.setOption(option);
  closeLoading()

  
  // myChart.setOption({
  //   backgroundColor: '#071938',
  //   geo: {
  //     map: 'zhejiang',
  //     roam: false,
  //     zoom: 1.2,
  //     itemStyle: {
  //       areaColor: '#0f2442',
  //       borderColor: '#2c6cc8'
  //     },
  //     emphasis: {
  //       areaColor: '#1e5eff'
  //     },
  //     label: {
  //       color: '#fff',
  //       fontSize: 10
  //     }
  //   },
  //   series: []
  // })
}

//杭州市各个区的行政区划
const cityAdcodeMap = {
  '上城区': '330102',
  '拱墅区': '330105',
  '西湖区': '330106',
  '滨江区': '330108',
  '萧山区': '330109',
  '余杭区': '330110',
  '富阳区': '330111',
  '临安区': '330112',
  '临平区': '330113',
  '钱塘区': '330114',
  '桐庐县': '330122',
  '淳安县': '330127',
  '建德市': '330182'
}

// 核心：点击下钻处理
async function handleMapClick(params) {
  let targetName = null
  let targetAdcode = null
  
   // 分支1：点击的是 geo 地图区域
  if (params.componentType === 'geo') {
    // geo 点击事件里，直接用 params.name
    targetName = params.name
  }
  // 分支2：点击的是 effectScatter 天气点
  else if (params.componentType === 'series' && params.componentSubType === 'effectScatter') {
    // 天气点点击事件里，用 params.data.name
    targetName = params.data.name
  }
  // 其他类型的点击，直接返回
  else {
    return
  }

  // 1. 判断当前层级，决定下钻到哪里
  let targetMapName = null

  //  浙江省 → 各个区
  // if (name === '') {
  //   targetAdcode = '330000'
  //   targetMapName = 'zhejiang'
  // }
  // 浙江省 → 对应城市（比如杭州市）
  // if (mapStack.value.at(-1).targetName === 'zhejiang') {
    
    // 这里可以根据你点击的城市名/编码动态获取adcode
    const cityAdcodeMap = {
      '杭州市': '330100',
      '宁波市': '330200',
      '温州市': '330300',
      '嘉兴市': '330400',
      '湖州市': '330500',
      '绍兴市': '330600',
      '金华市': '330700',
      '丽水市': '330800',
      '衢州市': '330900',
      '舟山市': '331000',
      '台州市': '331100',
    }
    
    targetAdcode = cityAdcodeMap[targetName]
    
    targetMapName = targetName
  // }
  
  if (!targetAdcode) return

  try {
    loading.value = true
    // 2. 从阿里云获取目标区域的GeoJSON
    const geoJson = await fetchAliyunGeoJSON(targetAdcode)
    // 3. 注册地图（避免重复注册）
    if (!echarts.getMap(targetMapName)) {
      echarts.registerMap(targetMapName, geoJson)
    }
    // 4. 压入层级栈，更新地图
    mapStack.value.push({ name: targetMapName, adcode: targetAdcode })
    showBackBtn.value = true

    // 配置天气数据
    renderCurrentMap()
    nextTick(() => {
      myChart.resize()
      closeLoading()
    })
  } catch (err) {
    console.error('地图下钻失败:', err)
    closeLoading() // 失败loading
  }
}

// 渲染当前层级的地图
function  renderCurrentMap(){
  const currentMap = mapStack.value.at(-1).name
  //  配置geo+天气映射
  // const option = getOption(weather)
  // myChart.setOption(option)
  
  myChart.setOption({
    geo: {
      map: currentMap,
      roam: false,
      zoom: currentMap === 'zhejiang' ? 1.2 : 1.5,
      itemStyle: {
        areaColor: '#0f2442',
        borderColor: '#2c6cc8'
      },
      emphasis: {
        areaColor: '#1e5eff'
      },
      label: {
        color: '#fff',
        fontSize: 10
      },
      layoutCenter: ['50%', '50%'],
      layoutSize: '68%'
    },
    series: []
  })
}

// 返回上一级
function goBack() {
  if (mapStack.value.length <= 1) return
  mapStack.value.pop()
  showBackBtn.value = mapStack.value.length > 1
  nextTick(() => {
      myChart.resize()
      closeLoading()
    })
  renderCurrentMap()
}

onMounted(async () => {

  myChart = echarts.init(chartRef.value)

  //拿天气数据
  const weatherData = await fetchWeather()

  //配置geo+天气映射
  await initChinaMap(weatherData)

  // 绑定点击事件（注意这里加了async）
  myChart.on('click', async (params) => {
    await handleMapClick(params)
  })

  window.addEventListener('resize', () => myChart.resize())
})

const zhejiangList = [
  { name: '杭州市', lng: 120.15, lat: 30.28 },
  { name: '宁波市', lng: 121.55, lat: 29.87 },
  { name: '温州市', lng: 120.65, lat: 28.02 },
  { name: '嘉兴市', lng: 120.75, lat: 30.77 },
  { name: '湖州市', lng: 120.10, lat: 30.87 },
  { name: '绍兴市', lng: 120.58, lat: 30.01 },
  { name: '金华市', lng: 119.65, lat: 29.12 },
  { name: '衢州市', lng: 118.88, lat: 28.97 },
  { name: '舟山市', lng: 122.20, lat: 30.00 },
  { name: '台州市', lng: 121.43, lat: 28.68 },
  { name: '丽水市', lng: 119.90, lat: 28.45 }
]

// 统一关闭 loading（稳定版）
function closeLoading() {
  setTimeout(() => {
    loading.value = false
  }, 280) // 地图渲染基本够了
}
// 免KEY天气请求
async function fetchWeather() {
  const result = []
  for (const city of zhejiangList) {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current=temperature_2m,weathercode&timezone=auto`
      )
      const data = await res.json()
      result.push({
        name: city.name,
        value: [city.lng, city.lat, data.current.temperature_2m], // [经,纬,温]
        temp: data.current.temperature_2m,
        weather: getWeatherText(data.current.weathercode)
      })
    } catch (e) {
      console.log(city.name + '天气获取失败')
    }
  }
  return result
}

// 天气code转文字
function getWeatherText(code) {
  if (code === 0) return '晴'
  if (code >=1 && code <=3) return '多云'
  if (code >=51 && code <=67) return '雨'
  if (code >=71 && code <=77) return '雪'
  return '未知'
}

// ECharts配置（核心：天气映射到geo）
function getOption(weatherData) {
  return {
    backgroundColor: '#040b20',
    tooltip: {
      trigger: 'item',
      formatter: p => `
        <div style="padding:8px;">
          <div>${p.data.name}</div>
          <div>天气：${p.data.weather}</div>
          <div>温度：${p.data.temp}℃</div>
        </div>
      `
    },
    // 阿里云geo底图
    geo: {
      map: 'zhejiang',
      roam: false,
      zoom: 1.2,
      itemStyle: { areaColor: '#0f1f3e', borderColor: '#2a82cc' },
      layoutCenter: ['50%', '50%'],
      layoutSize: '68%'
    },
    series: [
      {
        type: 'effectScatter',
        coordinateSystem: 'geo', // 绑定geo坐标系
        data: weatherData,
        symbolSize: val => 14 + Math.abs(val[2]/3), // 温度控大小
        rippleEffect: { scale: 3, brushType: 'stroke' },
        itemStyle: {
          color: p => {
            const w = p.data.weather
            if (w === '晴') return '#ffd940'
            if (w === '多云') return '#90a4ae'
            if (w === '雨') return '#409eff'
            if (w === '雪') return '#e0f7fa'
            return '#3b82f6'
          }
        },
        label: { show: true, formatter: '{b}\n{@2}℃', color: '#fff' }
      }
    ]
  }
}
onUnmounted(() => {
  myChart?.dispose()
})
</script>
<style scoped>
/* .chart-box {
  position: relative;
  width: 100vw;
  height: 100vh;
  background: #071938;
} */

.chart-box {
  width: 100%;
  height: 100%;
}
.map-chart {
  width: 100%;
  height: 100%;
}

.back-btn {
  position: absolute;
  top: 81px;
  left: 411px;
  padding: 8px 16px;
  background: #1e5eff;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
}

/* Loading遮罩层 */
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(7, 25, 56, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
}
/* Loading动画 */
.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: #42b9fa;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
</style>