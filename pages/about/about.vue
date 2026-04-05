<template>
  <view class="container">
    <view class="logo-section">
      <view class="logo">若冰</view>
      <text class="app-name">若冰代码手册</text>
      <text class="version">v1.0.0</text>
    </view>

    <view class="intro-section">
      <text class="intro-title">关于我们</text>
      <text class="intro-text">
        若冰代码手册是一个专注于网页设计与毕业设计资源分享的平台。我们致力于为开发者提供优质的项目源码、设计模板和学习资料。
      </text>
      <text class="intro-text">
        无论你是前端初学者，还是正在寻找毕业设计灵感的学生，这里都能找到适合你的资源。
      </text>
    </view>

    <view class="feature-section">
      <text class="feature-title">平台特色</text>
      <view class="feature-list">
        <view class="feature-item">
          <text class="feature-icon">📚</text>
          <text class="feature-name">资源丰富</text>
          <text class="feature-desc">涵盖网页设计、毕业设计等多种类型</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">⚡</text>
          <text class="feature-name">持续更新</text>
          <text class="feature-desc">定期更新最新最热的项目资源</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">💎</text>
          <text class="feature-name">质量保障</text>
          <text class="feature-desc">精选优质项目，代码规范清晰</text>
        </view>
      </view>
    </view>

    <view class="contact-section">
      <text class="contact-title">联系我们</text>
      <view class="contact-item">
        <text class="contact-label">客服微信：</text>
        <text class="contact-value">ruobingcode</text>
      </view>
      <view class="contact-item">
        <text class="contact-label">邮箱：</text>
        <text class="contact-value">contact@ruobingcode.com</text>
      </view>
    </view>

    <view class="footer">
      <text>© 2024 若冰代码手册 版权所有</text>
    </view>
  </view>
</template>

<script setup>
// 关于我们页面
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 40rpx 30rpx;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 50rpx;
}

.logo {
  width: 140rpx;
  height: 140rpx;
  background: linear-gradient(135deg, #FFD93D 0%, #F6AD55 100%);
  border-radius: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20rpx;
}

.app-name {
  font-size: 40rpx;
  font-weight: bold;
  color: #1F2937;
  margin-bottom: 8rpx;
}

.version {
  font-size: 26rpx;
  color: #9CA3AF;
}

.intro-section,
.feature-section,
.contact-section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.intro-title,
.feature-title,
.contact-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #1F2937;
  margin-bottom: 20rpx;
  padding-left: 20rpx;
  border-left: 8rpx solid #FFD93D;
}

.intro-text {
  font-size: 28rpx;
  color: #4B5563;
  line-height: 1.8;
  display: block;
  margin-bottom: 16rpx;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 30rpx;
  background: #f9fafb;
  border-radius: 16rpx;
}

.feature-icon {
  font-size: 60rpx;
  margin-bottom: 16rpx;
}

.feature-name {
  font-size: 30rpx;
  font-weight: 500;
  color: #1F2937;
  margin-bottom: 8rpx;
}

.feature-desc {
  font-size: 26rpx;
  color: #6B7280;
}

.contact-item {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.contact-item:last-child {
  border-bottom: none;
}

.contact-label {
  font-size: 28rpx;
  color: #6B7280;
  width: 160rpx;
}

.contact-value {
  flex: 1;
  font-size: 28rpx;
  color: #1F2937;
}

.footer {
  text-align: center;
  padding: 40rpx 0;
  font-size: 24rpx;
  color: #9CA3AF;
}
</style>
