<script setup lang="ts">
import { useCounterStore } from '../stores/counter'

const store = useCounterStore()
</script>

<template>
  <div class="home">
    <el-card class="homecard" shadow="hover">
      <template #header>
        <div class="card-header">
          <h2>欢迎登陆</h2>
        </div>
      </template>
      <el-descriptions :column="1" border label-width="80px">
        <el-descriptions-item label="用户名">
          {{store.username}}
        </el-descriptions-item>
        <el-descriptions-item label="密码">
          {{store.password}}
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #2bb14d 0%, #af1b5b 100%);
}
.homecard {
  width: 400px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
.card-header {
  /* display: flex;
  justify-content: center;
  align-items: center; */
  text-align: center;
}
</style>
