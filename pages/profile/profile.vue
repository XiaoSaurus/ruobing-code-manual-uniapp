<template>
  <view class="container">
    <!-- 未登录状态 -->
    <view v-if="!isLoggedIn" class="login-section">
      <view class="login-icon">👤</view>
      <text class="login-title">登录后查看更多内容</text>
      <text class="login-desc">收藏喜欢的资源，管理个人信息</text>
      <view class="login-buttons">
        <button class="btn-primary" @click="goToLogin">登录</button>
        <button class="btn-secondary" @click="goToRegister">注册账号</button>
      </view>
    </view>

    <!-- 已登录状态 -->
    <view v-else class="profile-section">
      <view class="user-header">
        <view class="avatar">{{ userInfo.nickname?.[0] || 'U' }}</view>
        <view class="user-info">
          <text class="nickname">{{ userInfo.nickname }}</text>
          <text class="username">{{ userInfo.username }}</text>
        </view>
      </view>

      <view class="stats-grid">
        <view class="stat-item">
          <text class="stat-num">{{ userInfo.collects || 0 }}</text>
          <text class="stat-label">收藏</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ userInfo.likes || 0 }}</text>
          <text class="stat-label">点赞</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ userInfo.views || 0 }}</text>
          <text class="stat-label">浏览</text>
        </view>
      </view>

      <view class="menu-list">
        <view class="menu-item" @click="editProfile">
          <text class="menu-icon">✏️</text>
          <text class="menu-text">编辑资料</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="goToAbout">
          <text class="menu-icon">ℹ️</text>
          <text class="menu-text">关于我们</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="checkUpdate">
          <text class="menu-icon">🔄</text>
          <text class="menu-text">版本更新</text>
          <text class="menu-version">v1.0.0</text>
        </view>
        <view class="menu-item logout" @click="logout">
          <text class="menu-icon">🚪</text>
          <text class="menu-text">退出登录</text>
          <text class="menu-arrow">></text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storage } from '@/utils/index.js'

const isLoggedIn = ref(false)
const userInfo = ref({})

onMounted(() => {
  checkLoginStatus()
})

const checkLoginStatus = () => {
  const token = storage.get('token')
  const user = storage.get('userInfo')
  if (token && user) {
    isLoggedIn.value = true
    userInfo.value = user
  }
}

const goToLogin = () => {
  uni.navigateTo({
    url: '/pages/login/login'
  })
}

const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}

const goToAbout = () => {
  uni.navigateTo({
    url: '/pages/about/about'
  })
}

const editProfile = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const checkUpdate = () => {
  uni.showModal({
    title: '版本更新',
    content: '当前版本 v1.0.0\n已是最新版本',
    showCancel: false
  })
}

const logout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        storage.remove('token')
        storage.remove('userInfo')
        isLoggedIn.value = false
        userInfo.value = {}
        uni.showToast({
          title: '已退出登录',
          icon: 'success'
        })
      }
    }
  })
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 未登录状态 */
.login-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 60rpx;
  background: #fff;
  min-height: 60vh;
}

.login-icon {
  font-size: 120rpx;
  margin-bottom: 30rpx;
}

.login-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #1F2937;
  margin-bottom: 16rpx;
}

.login-desc {
  font-size: 28rpx;
  color: #6B7280;
  margin-bottom: 60rpx;
}

.login-buttons {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.btn-primary {
  background: #FFD93D;
  color: #1F2937;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 50rpx;
  border: none;
}

.btn-secondary {
  background: #fff;
  color: #6B7280;
  font-size: 32rpx;
  border-radius: 50rpx;
  border: 2rpx solid #E5E7EB;
}

/* 已登录状态 */
.profile-section {
  padding: 30rpx;
}

.user-header {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 40rpx;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #FFD93D 0%, #F6AD55 100%);
  border-radius: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-right: 30rpx;
}

.user-info {
  flex: 1;
}

.nickname {
  font-size: 36rpx;
  font-weight: bold;
  color: #1F2937;
  display: block;
  margin-bottom: 8rpx;
}

.username {
  font-size: 26rpx;
  color: #6B7280;
}

.stats-grid {
  display: flex;
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx 0;
  margin-bottom: 30rpx;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-right: 1rpx solid #f0f0f0;
}

.stat-item:last-child {
  border-right: none;
}

.stat-num {
  font-size: 40rpx;
  font-weight: bold;
  color: #1F2937;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 26rpx;
  color: #6B7280;
}

.menu-list {
  background: #fff;
  border-radius: 20rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item.logout .menu-text {
  color: #EF4444;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 30rpx;
  color: #1F2937;
}

.menu-arrow {
  font-size: 28rpx;
  color: #9CA3AF;
}

.menu-version {
  font-size: 26rpx;
  color: #9CA3AF;
}
</style>
