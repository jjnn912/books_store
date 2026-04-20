<template>
  <div class="rank">
    <h3>热门书籍阅读排行</h3>
    <ul>
      <li>1. 《JavaScript 高级程序设计》</li>
      <li>2. 《平凡的世界》</li>
      <li>3. 《人类简史》</li>
      <li>4. 《三体》</li>
      <li>5. 《深入浅出Vue3》</li>
    </ul>
  </div>
</template>

<style scoped>
.rank {
  padding: 14px;
  background: rgba(15, 35, 70, 0.6);
  border: 1px solid #1a88ff;
  border-radius: 6px;
  height: 220px;
}
h3 {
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
}
</style>