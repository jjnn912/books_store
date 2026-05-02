<template>
    <div class="screen-wrapper">
      <Header />

      <div class="main-body">
        <div class="left-charts">
          <TemperatureCVue />
          <SignRain />
        </div>

        <div class="middle">
          <ChinaMap />
        </div>

        <div class="right-charts">
          <AreaRain />
          <HazeWeather />
          <HotAreaRank />
        </div>
      </div>
    </div>
</template>

<script setup>
// import ScreenFit from '../components/common/ScreenFit.vue';
import Header from '../components/datavisual/Header.vue';
import SignRain from '../components/datavisual/SignRain.vue';
import ChinaMap from '../components/datavisual/ChinaMap.vue';
import AreaRain from '../components/datavisual/AreaRain.vue';
import HazeWeather from '../components/datavisual/HazeWeather.vue';
import HotAreaRank from '../components/datavisual/HotAreaRank.vue';
import TemperatureCVue from '../components/datavisual/TemperatureC.vue';


import { onMounted } from 'vue'
</script>

<style scoped>
.screen-wrapper {
  width: 100%;
  height: 100%;
  background: #071024;

  /* width: 1920px;
  height: 1080px; */

}
.main-body {
  display: flex;
  padding: 10px;
  gap: 10px;
}
.middle {
  flex: 1;
}
.left-charts {
  width: 380px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-evenly;
}
.right-charts {
  width: 380px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}


</style>