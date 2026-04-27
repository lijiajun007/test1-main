<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useCounterStore } from '../stores/counter'
import router from '@/router'

const store = useCounterStore()
const formRef = ref(null)
const loginForm = reactive({
  username: '',
  password: '',
})

const loginRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const onSubmit = () => {
  formRef.value?.validate((valid: boolean) => {
    console.log(valid)

    if (valid) {
      store.username = loginForm.username
      store.password = loginForm.password
      router.push('/home') // 登录成功后跳转到主页
    }
  })
}
</script>

<template>
  <div class="login-view">
    <el-card class="login-card" shadow="hover">
      <template #header>
        <div class="login-header">
          <h2>用户登录</h2>
        </div>
      </template>
      <el-form label-width="80px" ref="formRef" :model="loginForm" :rules="loginRules">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="loginForm.username"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginForm.password" type="password"></el-input>
        </el-form-item>
      </el-form>
      <el-button type="primary" style="width: 100%" @click="onSubmit">登录</el-button>
    </el-card>
  </div>
</template>

<style scoped>
.login-view {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(45deg, #667eea73, #764ba280, #ff7f5f71, #7bfe847a);
  background-size: 400% 400%;
  animation: gradientShift 12s ease infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

/* @media (prefers-reduced-motion: reduce) {
  .login-view {
    animation: none;
    background-size: cover;
  }
} */

.login-card {
  width: 400px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  /* backdrop-filter: blur(6px); */
  /* background: rgba(255, 255, 255, 0.12); */
  /* border-radius: 8px; */
  /* color: #fff; */
}
.login-header {
  text-align: center;
}
</style>
