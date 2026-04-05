<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input 
          type="text" 
          placeholder="搜索毕业设计..." 
          v-model="searchKeyword"
          @input="handleSearch"
        />
        <text v-if="searchKeyword" class="clear-icon" @click="clearSearch">✕</text>
      </view>
    </view>

    <!-- 标签筛选 -->
    <scroll-view scroll-x class="tag-scroll">
      <view class="tag-list">
        <view 
          class="tag-item" 
          :class="{ active: currentTag === '' }"
          @click="selectTag('')"
        >
          全部
        </view>
        <view 
          class="tag-item" 
          v-for="tag in tags" 
          :key="tag"
          :class="{ active: currentTag === tag }"
          @click="selectTag(tag)"
        >
          {{ tag }}
        </view>
      </view>
    </scroll-view>

    <!-- 列表 -->
    <scroll-view scroll-y class="list-container" @scrolltolower="loadMore">
      <view class="item-list">
        <view 
          class="item-card" 
          v-for="item in filteredList" 
          :key="item.id"
          @click="goToDetail(item)"
        >
          <view class="item-image" :style="{ background: getGradient(item.id) }">
            <view class="item-tags">
              <text v-for="(tag, idx) in item.tags.slice(0, 2)" :key="idx" class="item-tag">{{ tag }}</text>
            </view>
          </view>
          <view class="item-info">
            <text class="item-title">{{ item.title }}</text>
            <text class="item-desc">{{ item.description }}</text>
            <view class="item-meta">
              <text class="meta-time">{{ item.createTime }}</text>
              <view class="meta-stats">
                <text class="meta-stat">👁 {{ formatNumber(item.views) }}</text>
                <text class="meta-stat">❤️ {{ formatNumber(item.likes) }}</text>
                <text class="meta-stat">⭐ {{ formatNumber(item.collects) }}</text>
              </view>
            </view>
          </view>
          <view class="detail-btn">
            <text>详情</text>
          </view>
        </view>
      </view>
      
      <!-- 加载更多 -->
      <view class="load-more">
        <text v-if="loading">加载中...</text>
        <text v-else-if="noMore">没有更多了</text>
        <text v-else>上拉加载更多</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { mockData } from '@/utils/mock.js'
import { formatNumber, debounce } from '@/utils/index.js'

const searchKeyword = ref('')
const currentTag = ref('')
const loading = ref(false)
const noMore = ref(false)
const page = ref(1)

const graduationList = ref([])

onMounted(() => {
  graduationList.value = mockData.graduationList
})

const tags = ['Spring Boot', 'Vue', '微信小程序', 'Java', '电商', '管理系统']

const filteredList = computed(() => {
  let list = graduationList.value
  
  // 搜索过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    list = list.filter(item => 
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword) ||
      item.tags.some(tag => tag.toLowerCase().includes(keyword))
    )
  }
  
  // 标签过滤
  if (currentTag.value) {
    list = list.filter(item => item.tags.includes(currentTag.value))
  }
  
  return list
})

const getGradient = (id) => {
  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  ]
  return gradients[id % gradients.length]
}

const handleSearch = debounce(() => {
  page.value = 1
  noMore.value = false
}, 300)

const clearSearch = () => {
  searchKeyword.value = ''
  page.value = 1
}

const selectTag = (tag) => {
  currentTag.value = tag
  page.value = 1
}

const goToDetail = (item) => {
  uni.navigateTo({
    url: `/pages/detail/detail?id=${item.id}&category=graduation`
  })
}

const loadMore = () => {
  if (loading.value || noMore.value) return
  loading.value = true
  
  setTimeout(() => {
    loading.value = false
    noMore.value = true
  }, 1000)
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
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

.clear-icon {
  font-size: 24rpx;
  color: #9CA3AF;
  padding: 10rpx;
}

.tag-scroll {
  background: #fff;
  padding: 0 30rpx 20rpx;
  white-space: nowrap;
}

.tag-list {
  display: flex;
  gap: 16rpx;
}

.tag-item {
  padding: 10rpx 24rpx;
  background: #f5f5f5;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #6B7280;
  transition: all 0.3s;
}

.tag-item.active {
  background: #FFD93D;
  color: #1F2937;
  font-weight: 500;
}

.list-container {
  height: calc(100vh - 200rpx);
  padding: 20rpx 30rpx;
}

.item-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.item-card {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}

.item-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 10rpx;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6rpx;
}

.item-tag {
  background: rgba(255,255,255,0.9);
  padding: 4rpx 10rpx;
  border-radius: 8rpx;
  font-size: 18rpx;
  color: #1F2937;
}

.item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #1F2937;
  display: block;
  margin-bottom: 8rpx;
}

.item-desc {
  font-size: 24rpx;
  color: #6B7280;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 12rpx;
}

.item-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.meta-time {
  font-size: 22rpx;
  color: #9CA3AF;
}

.meta-stats {
  display: flex;
  gap: 16rpx;
}

.meta-stat {
  font-size: 22rpx;
  color: #9CA3AF;
}

.detail-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24rpx;
  background: #E3F2FD;
  border-radius: 30rpx;
  margin-left: 16rpx;
  align-self: center;
}

.detail-btn text {
  font-size: 26rpx;
  color: #1976D2;
  font-weight: 500;
}

.load-more {
  text-align: center;
  padding: 30rpx;
  color: #9CA3AF;
  font-size: 26rpx;
}
</style>
