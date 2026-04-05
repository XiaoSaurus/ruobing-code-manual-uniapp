<template>
  <view class="container">
    <view class="header">
      <text class="title">欢迎回来</text>
      <text class="subtitle">登录后收藏喜欢的资源</text>
    </view>

    <view class="form">
      <view class="input-group">
        <text class="input-label">用户名/手机号</text>
        <input 
          type="text" 
          v-model="form.username"
          placeholder="请输入用户名或手机号"
          class="input-field"
        />
      </view>

      <view class="input-group">
        <text class="input-label">密码</text>
        <input 
          type="password" 
          v-model="form.password"
          placeholder="请输入密码"
          class="input-field"
        />
      </view>

      <view class="options">
        <text class="forgot-link" @click="forgotPassword">忘记密码？</text>
      </view>

      <button class="login-btn" :disabled="!canSubmit" @click="handleLogin">登录</button>

      <view class="register-link">
        <text>还没有账号？</text>
        <text class="link" @click="goToRegister">立即注册</text>
      </view>
    </view>

    <!-- 其他登录方式 -->
    <view class="other-login">
      <view class="divider">
        <view class="line"></view>
        <text>其他登录方式</text>
        <view class="line"></view>
      </view>
      <view class="login-icons">
        <view class="login-icon" @click="wechatLogin">
          <text>💬</text>
          <text class="icon-text">微信</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { storage, showToast } from '@/utils/index.js'

const form = ref({
  username: '',
  password: ''
})

const canSubmit = computed(() => {
  return form.value.username && form.value.password
})

const handleLogin = () => {
  if (!form.value.username) {
    showToast('请输入用户名')
    return
  }
  if (!form.value.password) {
    showToast('请输入密码')
    return
  }

  // 模拟登录
  showToast('登录中...', 'loading')
  
  setTimeout(() => {
    const userInfo = {
      id: 1,
      username: form.value.username,
      nickname: form.value.username,
      avatar: '',
      collects: 12,
      likes: 28,
      views: 156
    }
    
    storage.set('token', 'mock_token_' + Date.now())
    storage.set('userInfo', userInfo)
    
    showToast('登录成功', 'success')
    
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/profile/profile'
      })
    }, 1500)
  }, 1000)
}

const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}

const forgotPassword = () => {
  showToast('功能开发中')
}

const wechatLogin = () => {
  showToast('功能开发中')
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

.options {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 40rpx;
}

.forgot-link {
  font-size: 26rpx;
  color: #6B7280;
}

.login-btn {
  background: #FFD93D;
  color: #1F2937;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 50rpx;
  height: 90rpx;
  line-height: 90rpx;
  border: none;
}

.login-btn[disabled] {
  background: #E5E7EB;
  color: #9CA3AF;
}

.register-link {
  text-align: center;
  margin-top: 40rpx;
  font-size: 28rpx;
  color: #6B7280;
}

.register-link .link {
  color: #FFD93D;
  font-weight: 500;
  margin-left: 8rpx;
}

.other-login {
  margin-top: 80rpx;
}

.divider {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
}

.divider text {
  font-size: 26rpx;
  color: #9CA3AF;
  padding: 0 20rpx;
  white-space: nowrap;
}

.line {
  flex: 1;
  height: 1rpx;
  background: #E5E7EB;
}

.login-icons {
  display: flex;
  justify-content: center;
}

.login-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.login-icon text:first-child {
  font-size: 60rpx;
}

.icon-text {
  font-size: 24rpx;
  color: #6B7280;
}
</style>
