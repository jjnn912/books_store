<template>
    <div class="screen-wrapper">
      <Header />

      <div class="main-body">
        <TotalPanel />

        <div class="middle">
          <ChinaMap />
        </div>

        <div class="right-charts">
          <BookCategory />
          <ReadTrend />
          <HotBookRank />
        </div>
      </div>
    </div>
</template>

<script setup>
// import ScreenFit from '../components/common/ScreenFit.vue';
import Header from '../components/datavisual/Header.vue';
import TotalPanel from '../components/datavisual/TotalPanel.vue';
import ChinaMap from '../components/datavisual/ChinaMap.vue';
import BookCategory from '../components/datavisual/BookCategory.vue';
import ReadTrend from '../components/datavisual/ReadTrend.vue';
import HotBookRank from '../components/datavisual/HotBookRank.vue';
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
  height: calc(100% - 70px);
}
.middle {
  flex: 1;
}
.right-charts {
  width: 380px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}


</style>