<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input 
          type="text" 
          placeholder="搜索网页设计、毕业设计..." 
          v-model="searchKeyword"
          @confirm="handleSearch"
        />
      </view>
    </view>

    <!-- 轮播图 -->
    <swiper class="banner" indicator-dots autoplay circular>
      <swiper-item v-for="(item, index) in banners" :key="index">
        <view class="banner-item" :style="{ background: item.bg }">
          <text class="banner-title">{{ item.title }}</text>
          <text class="banner-subtitle">{{ item.subtitle }}</text>
        </view>
      </swiper-item>
    </swiper>

    <!-- 最近更新 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">最近更新</text>
        <text class="section-more" @click="goToWebDesign">更多 ></text>
      </view>
      <scroll-view scroll-x class="horizontal-scroll">
        <view 
          class="card-item" 
          v-for="item in recentUpdates" 
          :key="item.id"
          @click="goToDetail(item)"
        >
          <view class="card-image" :style="{ background: getGradient(item.id) }">
            <text class="card-category">{{ item.category === 'web-design' ? '网页设计' : '毕业设计' }}</text>
          </view>
          <view class="card-content">
            <text class="card-title">{{ item.title }}</text>
            <view class="card-stats">
              <text class="stat">👁 {{ formatNumber(item.views) }}</text>
              <text class="stat">❤️ {{ formatNumber(item.likes) }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 热度最高 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">🔥 热度最高</text>
        <text class="section-more" @click="goToGraduation">更多 ></text>
      </view>
      <view class="hot-list">
        <view 
          class="hot-item" 
          v-for="(item, index) in hotItems" 
          :key="item.id"
          @click="goToDetail(item)"
        >
          <view class="hot-rank" :class="{ 'top3': index < 3 }">{{ index + 1 }}</view>
          <view class="hot-image" :style="{ background: getGradient(item.id) }"></view>
          <view class="hot-content">
            <text class="hot-title">{{ item.title }}</text>
            <text class="hot-desc">{{ item.description }}</text>
            <view class="hot-stats">
              <text class="hot-stat">🔥 {{ formatNumber(item.views) }}</text>
              <text class="hot-stat">👍 {{ formatNumber(item.likes) }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { mockData } from '@/utils/mock.js'
import { formatNumber } from '@/utils/index.js'

const searchKeyword = ref('')
const banners = ref([
  { title: '若冰代码手册', subtitle: '优质网页设计与毕业设计资源', bg: 'linear-gradient(135deg, #FFD93D 0%, #F6AD55 100%)' },
  { title: '网页设计精选', subtitle: '响应式、现代化前端模板', bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { title: '毕业设计大全', subtitle: 'Java、Vue、小程序项目源码', bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }
])

const recentUpdates = ref([])
const hotItems = ref([])

onMounted(() => {
  recentUpdates.value = mockData.recentUpdates
  hotItems.value = mockData.hotItems
})

const getGradient = (id) => {
  const gradients = [
    'linear-gradient(135deg, #FFD93D 0%, #F6AD55 100%)',
    'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  ]
  return gradients[id % gradients.length]
}

const handleSearch = () => {
  if (!searchKeyword.value.trim()) return
  uni.navigateTo({
    url: `/pages/web-design/web-design?keyword=${encodeURIComponent(searchKeyword.value)}`
  })
}

const goToDetail = (item) => {
  uni.navigateTo({
    url: `/pages/detail/detail?id=${item.id}&category=${item.category}`
  })
}

const goToWebDesign = () => {
  uni.switchTab({
    url: '/pages/web-design/web-design'
  })
}

const goToGraduation = () => {
  uni.switchTab({
    url: '/pages/graduation-project/graduation-project'
  })
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20rpx;
}

.search-bar {
  padding: 20rpx 30rpx;
  background: #fff;
}

.search-input {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 16rpx 30rpx;
}

.search-icon {
  font-size: 28rpx;
  margin-right: 16rpx;
  color: #9CA3AF;
}

.search-input input {
  flex: 1;
  font-size: 28rpx;
  color: #1F2937;
}

.banner {
  height: 280rpx;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.banner-item {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 40rpx;
}

.banner-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.banner-subtitle {
  font-size: 26rpx;
  color: rgba(255,255,255,0.9);
}

.section {
  margin: 30rpx 0;
  background: #fff;
  padding: 30rpx 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #1F2937;
}

.section-more {
  font-size: 26rpx;
  color: #6B7280;
}

.horizontal-scroll {
  white-space: nowrap;
  padding-left: 30rpx;
}

.card-item {
  display: inline-block;
  width: 280rpx;
  margin-right: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.08);
}

.card-image {
  height: 160rpx;
  position: relative;
}

.card-category {
  position: absolute;
  top: 10rpx;
  left: 10rpx;
  background: rgba(255,255,255,0.9);
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
  font-size: 20rpx;
  color: #1F2937;
}

.card-content {
  padding: 16rpx;
}

.card-title {
  font-size: 26rpx;
  color: #1F2937;
  font-weight: 500;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 10rpx;
}

.card-stats {
  display: flex;
  gap: 16rpx;
}

.stat {
  font-size: 22rpx;
  color: #9CA3AF;
}

.hot-list {
  padding: 0 30rpx;
}

.hot-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.hot-item:last-child {
  border-bottom: none;
}

.hot-rank {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #E5E7EB;
  border-radius: 12rpx;
  font-size: 24rpx;
  font-weight: bold;
  color: #6B7280;
  margin-right: 20rpx;
}

.hot-rank.top3 {
  background: #FFD93D;
  color: #1F2937;
}

.hot-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.hot-content {
  flex: 1;
  min-width: 0;
}

.hot-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #1F2937;
  display: block;
  margin-bottom: 8rpx;
}

.hot-desc {
  font-size: 24rpx;
  color: #6B7280;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 8rpx;
}

.hot-stats {
  display: flex;
  gap: 20rpx;
}

.hot-stat {
  font-size: 22rpx;
  color: #9CA3AF;
}
</style>
