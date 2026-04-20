<template>
  <div class="panel">
    <div class="card">
      <p>总阅览人次</p >
      <h2>1,324,810</h2>
    </div>
    <div class="card">
      <p>书籍总数</p >
      <h2>5,550</h2>
    </div>
    <div class="card">
      <p>活跃用户</p >
      <h2>8,850</h2>
    </div>
    <div class="card">
      <p>人均阅读时长</p >
      <h2>32.6 分钟</h2>
    </div>
  </div>
</template>

<style scoped>
.panel {
  width: 260px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card {
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  padding: 14px;
  border-radius: 6px;
}
p {
  font-size: 14px;
  color: #a0cfff;
  margin: 0 0 6px 0;
}
h2 {
  font-size: 22px;
  color: #00eaff;
  margin: 0;
}
</style>