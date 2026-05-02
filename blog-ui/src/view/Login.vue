<template>
    <div class="login-wrapper">
        <!-- 背景装饰 -->
        <div class="bg-light light-1"></div>
        <div class="bg-light light-2"></div>

        <div class="login-card">
        <div class="login-header">
            <h2>气象系统</h2>
        </div>

        <el-form ref="formRef" :model="form" :rules="rules" class="login-form">
            <el-form-item prop="username">
            <el-input
                v-model="form.username"
                placeholder="请输入账号"
                prefix-icon="User"
                clearable
            />
            </el-form-item>

            <el-form-item prop="password">
            <el-input
                v-model="form.password"
                placeholder="请输入密码"
                prefix-icon="Lock"
                show-password
            />
            </el-form-item>
            <el-form-item prop="email">
              <el-input
                  v-model="form.email"
                  placeholder="请输入邮箱"
                  prefix-icon="Message"
                  clearable
              />
            </el-form-item>
            <!-- 验证码 -->
            <el-form-item prop="code">
              <div class="code-item">
                <el-input
                  v-model="form.code"
                  placeholder="请输入邮箱验证码"
                  class="code-input"
                />
                <el-button
                  @click="sendCode"
                  :disabled="codeDisabled"
                  class="code-btn"
                >
                  {{ codeText }}
                </el-button>
              </div>
            </el-form-item>

            <div class="login-option">
            <!-- <el-checkbox v-model="form.remember">记住我</el-checkbox> -->
            <span class="forget" @click="forget">忘记密码</span >
            <span class="register" @click="register">注册</span >
            </div>

            <el-button
            type="primary"
            class="login-btn"
            :loading="loading"
            @click="submitForm"
            >
            登录
            </el-button>
        </el-form>
        </div>
    </div>
</template>


<script setup lang="ts">
import { reactive, ref,computed } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

import {login,sendEmailCode} from '../api/user'

import {useRouter,useRoute} from 'vue-router'
const router = useRouter();
const route = useRoute();

const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '李四',
  password: '54645754',
  email: 'lumei912@163.com',
  code: '437289',
  // remember: false
})

const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { required: false,type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}


// 验证码倒计时
const codeText = ref('获取验证码')
const codeDisabled = ref(false)
let timer = null
const sendCode = async() => {
  if (!form.email) {
    ElMessage.warning('请先输入邮箱')
    return
  }
  //邮箱校验
  const isEmailValid = computed(() => {
    return /^[\w.-]+@[\w.-]+\.\w+$/.test(form.email)
  })
  
  if (codeDisabled.value || !isEmailValid.value){
    ElMessage.warning('请正确输入邮箱')
    return
  } 
  
  
  codeDisabled.value = true
  let count = 60
  codeText.value = `${count}s`
  
  //调用发送验证码接口
  
  await sendEmailCode({email:form.email})
  .then(res => {
    ElMessage.success('请查看邮箱验证码')
  })
  .catch(err => {
    ElMessage.error('发送邮箱验证码失败')
  })
  
  //发送验证码
  timer = setInterval(() => {
    count--
    if (count <= 0) {
      clearInterval(timer)
      codeDisabled.value = false
      codeText.value = '获取验证码'
    } else {
      codeText.value = `${count}s`
    }
  }, 1000)
}

//登录 访问后台
const submitForm = async () => {
  router.push('/home');
  // const valid = await formRef.value?.validate()
  // if (!valid) return
  //   loading.value = true;
    
  //   //登录请求
  //   const res = await login(form);  //单个登录信息
  //   console.log(res,'登录信息');
    
    
  //   setTimeout(() => {
  //       ElMessage.success('登录成功')
  //       loading.value = false
  //       router.push('/home')
  //   }, 1200)
    
};



const forget = () => {
  router.push('/forget')
}

//注册
const register = () => {
  router.push('/register')
}


</script>


<style scoped>
.login-wrapper {
  width: 100vw;
  height: 100vh;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

/* 动态光效 */
.bg-light {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
  animation: float 12s infinite ease-in-out;
}
.light-1 {
  width: 360px;
  height: 360px;
  background: #4f46e5;
  top: 10%;
  left: 20%;
}
.light-2 {
  width: 400px;
  height: 400px;
  background: #0ea5e9;
  bottom: 10%;
  right: 20%;
  animation-delay: -4s;
}
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

/* 玻璃卡片核心 */
.login-card {
  width: 100%;
  max-width: 440px;
  padding: 48px 40px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.3);
  z-index: 10;
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}
.login-header h2 {
  font-size: 26px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 6px;
}
.login-header p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.login-option {
  display: flex;
  justify-content: flex-start;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}
.login-option span {
  margin-right: 12px;
}
.forget  {
  color: #3b82f6;
  cursor: pointer;
  text-decoration:underline;
}
.login-btn {
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  background: linear-gradient(90deg, #3b82f6, #4f46e5);
  border: none;
}

/* 输入框深色玻璃样式 */
:deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: none;
}
:deep(.el-input__inner) {
  color: #fff;
}
:deep(.el-input__inner::placeholder) {
  color: rgba(255, 255, 255, 0.4);
}
:deep(.el-checkbox__label) {
  color: rgba(255, 255, 255, 0.7);
}
.code-item {
  display: flex;
  gap: 30px;
}
</style>