<template>
  <div class="forgot-page">
    <div class="forgot-card">
      <h2 class="card-title">找回密码</h2>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="80px"
        class="form-box"
      >
        <!-- 邮箱 -->
        <el-form-item label="邮箱" prop="email">
          <el-input
            v-model="form.email"
            placeholder="请输入注册邮箱"
            clearable
          />
        </el-form-item>

        <!-- 验证码 -->
        <el-form-item label="验证码" prop="code">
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

        <!-- 新密码 -->
        <el-form-item label="新密码" prop="newPassword">
          <el-input
            v-model="form.newPassword"
            type="password"
            placeholder="6~18位新密码"
            show-password
          />
        </el-form-item>

        <!-- 确认密码 -->
        <el-form-item label="确认密码" prop="newAginPassword">
          <el-input
            v-model="form.newAginPassword"
            type="password"
            placeholder="再次输入新密码"
            show-password
          />
        </el-form-item>

        <!-- 按钮 -->
        <el-form-item class="btn-group">
          <el-button type="primary" @click="onSubmit" class="btn-confirm">
            重置密码
          </el-button>
          <el-button @click="$router.push('/login')" class="btn-back">
            返回登录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import {resetPassword} from '../../api/user'

const router = useRouter()
const formRef = ref(null)

const form = reactive({
  email: 'lumei912@163.com',
  code: '654633',
  newPassword: '54645754',
  newAginPassword: '54645754'
})

const rules = {
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 18, message: '长度在 6 到 18 位', trigger: 'blur' }
  ],
  newAginPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (_, value) => value === form.newPassword,
      message: '两次密码不一致',
      trigger: 'blur'
    }
  ]
}

// 验证码倒计时
const codeText = ref('获取验证码')
const codeDisabled = ref(false)
let timer = null

const sendCode = () => {
  if (!form.email) {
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

// 提交重置
const onSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  // 调用重置接口
  console.log(form,'9999999');
  
  const res = await resetPassword(form);
  ElMessage.success(res.message)
  // router.push('/login')
}

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.forgot-page {
  width: 100vw;
  height: 100vh;
  background: #141625;
  background: linear-gradient(180deg, #111827 0%, #1f2937 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  box-sizing: border-box;
}

.forgot-card {
  width: 100%;
  max-width: 460px;
  background: #fff;
  border-radius: 12px;
  padding: 45px 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.card-title {
  text-align: center;
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 35px;
  color: #333;
}

.form-box {
  width: 100%;
}

.code-item {
  display: flex;
  gap: 12px;
}

.code-input {
  flex: 1;
}

.btn-group {
  display: flex;
  gap: 15px;
  margin-top: 10px;
}

.btn-confirm {
  flex: 1;
  height: 44px;
}

.btn-back {
  width: 110px;
  height: 44px;
}
</style>