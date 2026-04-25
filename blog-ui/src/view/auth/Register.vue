<template>
  <div class="register-container">
    <div class="register-box">
      <h2 class="title">用户注册</h2>
      <el-form
        ref="regFormRef"
        :model="regForm"
        :rules="regRules"
        label-width="0"
        class="reg-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="regForm.username"
            placeholder="请输入用户名"
            prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="regForm.password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item prop="confirmPwd">
          <el-input
            v-model="regForm.confirmPwd"
            placeholder="请确认密码"
            prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item prop="email">
          <el-input
            v-model="regForm.email"
            placeholder="请输入注册邮箱"
            prefix-icon="Message"
            clearable
          />
        </el-form-item>
        <!-- 验证码 -->
        <el-form-item prop="code">
          <div class="code-item">
            <el-input
              v-model="regForm.code"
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

        <el-form-item>
          <el-button
            type="primary"
            class="reg-btn"
            :loading="loading"
            @click="handleRegister"
          >
            立即注册
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-tip" @click="goLogin">
        已有账号？前往登录
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loading = ref(false)
const regFormRef = ref()

// 注册表单
const regForm = reactive({
  username: '',
  password: '',
  confirmPwd: '',
  email:'',
  code:''
})

// 表单校验规则
const regRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于6位', trigger: 'blur' }
  ],
  confirmPwd: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== regForm.password) {
          callback(new Error('两次密码输入不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}

// 验证码倒计时
const codeText = ref('获取验证码')
const codeDisabled = ref(false)
let timer = null

const sendCode = () => {
  if (!regForm.email) {
    ElMessage.warning('请先输入邮箱')
    return
  }
  codeDisabled.value = true
  let count = 60
  codeText.value = `${count}s`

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
  ElMessage.success('验证码已发送至邮箱')
}


// 注册提交
const handleRegister = async () => {
  await regFormRef.value.validate()
  loading.value = true
  
  // 模拟注册请求
  setTimeout(() => {
    ElMessage.success('注册成功，请登录')
    loading.value = false
    router.push('/login')
  }, 800)
}

// 跳转登录
const goLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.register-container {
  width: 100vw;
  height: 100vh;
  background: #0f172a;
  display: flex;
  justify-content: center;
  align-items: center;
}
.register-box {
  width: 420px;
  padding: 40px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
}
.title {
  text-align: center;
  font-size: 24px;
  color: #333;
  margin-bottom: 35px;
}
.reg-form {
  margin-bottom: 20px;
}
.reg-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
}
.login-tip {
  text-align: center;
  color: #409eff;
  cursor: pointer;
  font-size: 14px;
}
.code-item {
  display: flex;
  gap: 30px;
}
</style>