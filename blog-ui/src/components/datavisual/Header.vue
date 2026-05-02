<template>
  <div class="header">
    <div class="left-context">
      <span>{{currenttime}}</span>
    </div>
    <div class="title"><h1>气象系统 · 浙江省气象数据</h1></div>
    <div class="right-context">
      <div class="city-context">
        <el-icon><Location /></el-icon>
        <span>{{weather.city}}</span>
      </div>
      <div class="weather-context">
        <weather-icon :type="weather.weather"></weather-icon>
      </div>
      <!-- <div class="user-context">
        <el-icon><User /></el-icon>
      </div> -->
    </div>
  </div>
</template>

<script setup>
import { reactive,onMounted,onUnmounted, ref } from "vue";

//当前时间
const currenttime = ref('')
// 更新时间
const updateTime = () => {
  const now = new Date()
  currenttime.value = now.toLocaleString()
  // 想要更美观的格式可以用下面这句
  currenttime.value = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}
// 每秒更新
let timer = null
onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})


//当前天气
import WeatherIcon from '../common/WeatherIcon.vue'
//调用后台天气接口 包括天气 当前位置
const weather = reactive({
  city: "临安",
  weather: "thunder"
})




</script>

<style scoped>
.header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(100deg, #050d20, #0c244a);
}
.left-context {
  font-size: 18px;
  color: #00ccff;
  letter-spacing: 2px;
  margin-left: 20px;
}
h1 {
  font-size: 26px;
  color: #00ccff;
  letter-spacing: 2px;
  margin-left: -20px;
}
.right-context {
  display: flex;
  font-size: 18px;
  color: #00ccff;
  letter-spacing: 2px;
  margin-right: 30px;
}

.city-context .weather-context{
  display: grid;
  place-items: center;
}
span {
  margin: 0 5px;
}
/* .user-context {
  display: grid;
  place-items: center;
  cursor: pointer;
} */

</style>