<template>
  <view class="container">
    <view class="header">
      <text class="title">创建账号</text>
      <text class="subtitle">注册后即可收藏和管理资源</text>
    </view>

    <view class="form">
      <view class="input-group">
        <text class="input-label">用户名</text>
        <input 
          type="text" 
          v-model="form.username"
          placeholder="请输入用户名（2-20位字符）"
          class="input-field"
        />
      </view>

      <view class="input-group">
        <text class="input-label">手机号</text>
        <input 
          type="number" 
          v-model="form.phone"
          placeholder="请输入手机号"
          class="input-field"
        />
      </view>

      <view class="input-group">
        <text class="input-label">密码</text>
        <input 
          type="password" 
          v-model="form.password"
          placeholder="请输入密码（6位以上）"
          class="input-field"
        />
      </view>

      <view class="input-group">
        <text class="input-label">确认密码</text>
        <input 
          type="password" 
          v-model="form.confirmPassword"
          placeholder="请再次输入密码"
          class="input-field"
        />
      </view>

      <view class="input-group verify-group">
        <text class="input-label">验证码</text>
        <view class="verify-row">
          <input 
            type="number" 
            v-model="form.code"
            placeholder="请输入验证码"
            class="input-field verify-input"
          />
          <view class="verify-btn" @click="sendCode">
            <text>{{ verifyText }}</text>
          </view>
        </view>
      </view>

      <button class="register-btn" :disabled="!canSubmit" @click="handleRegister">注册</button>

      <view class="login-link">
        <text>已有账号？</text>
        <text class="link" @click="goToLogin">立即登录</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { storage, showToast } from '@/utils/index.js'

const form = ref({
  username: '',
  phone: '',
  password: '',
  confirmPassword: '',
  code: ''
})

const verifyText = ref('获取验证码')
const canSubmit = computed(() => {
  return form.value.username && form.value.phone && form.value.password && form.value.confirmPassword && form.value.code
})

const sendCode = () => {
  if (!form.value.phone) {
    showToast('请输入手机号')
    return
  }
  
  let countdown = 60
  const timer = setInterval(() => {
    countdown--
    verifyText.value = `${countdown}s后重试`
    if (countdown <= 0) {
      clearInterval(timer)
      verifyText.value = '获取验证码'
    }
  }, 1000)
  
  showToast('验证码已发送', 'success')
}

const handleRegister = () => {
  if (!form.value.username || form.value.username.length < 2) {
    showToast('用户名长度需在2-20位之间')
    return
  }
  
  if (!/^1[3-9]\d{9}$/.test(form.value.phone)) {
    showToast('请输入正确的手机号')
    return
  }
  
  if (form.value.password.length < 6) {
    showToast('密码长度需在6位以上')
    return
  }
  
  if (form.value.password !== form.value.confirmPassword) {
    showToast('两次密码输入不一致')
    return
  }
  
  showToast('注册中...', 'loading')
  
  setTimeout(() => {
    const userInfo = {
      id: Date.now(),
      username: form.value.username,
      nickname: form.value.username,
      phone: form.value.phone,
      avatar: '',
      collects: 0,
      likes: 0,
      views: 0
    }
    
    storage.set('token', 'mock_token_' + Date.now())
    storage.set('userInfo', userInfo)
    
    showToast('注册成功', 'success')
    
    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    }, 1500)
  }, 1000)
}

const goToLogin = () => {
  uni.navigateBack()
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #fff;
  padding: 80rpx 50rpx;
}

.header {
  margin-bottom: 60rpx;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  color: #1F2937;
  display: block;
  margin-bottom: 16rpx;
}

.subtitle {
  font-size: 28rpx;
  color: #6B7280;
}

.form {
  margin-bottom: 60rpx;
}

.input-group {
  margin-bottom: 30rpx;
}

.input-label {
  font-size: 28rpx;
  color: #1F2937;
  margin-bottom: 12rpx;
  display: block;
}

.input-field {
  height: 90rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  padding: 0 30rpx;
  font-size: 30rpx;
  color: #1F2937;
}

.verify-row {
  display: flex;
  gap: 20rpx;
}

.verify-input {
  flex: 1;
}

.verify-btn {
  width: 220rpx;
  height: 90rpx;
  background: #E3F2FD;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.verify-btn text {
  font-size: 26rpx;
  color: #1976D2;
}

.register-btn {
  background: #FFD93D;
  color: #1F2937;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 50rpx;
  height: 90rpx;
  line-height: 90rpx;
  border: none;
  margin-top: 20rpx;
}

.register-btn[disabled] {
  background: #E5E7EB;
  color: #9CA3AF;
}

.login-link {
  text-align: center;
  margin-top: 40rpx;
  font-size: 28rpx;
  color: #6B7280;
}

.login-link .link {
  color: #FFD93D;
  font-weight: 500;
  margin-left: 8rpx;
}
</style>
