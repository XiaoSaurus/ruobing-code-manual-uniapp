<template>
  <view class="container">
    <view v-if="detail" class="detail-content">
      <!-- 封面图 -->
      <view class="cover" :style="{ background: getGradient(detail.id) }">
        <view class="cover-tags">
          <text v-for="(tag, idx) in detail.tags" :key="idx" class="cover-tag">{{ tag }}</text>
        </view>
      </view>

      <!-- 标题区域 -->
      <view class="header">
        <text class="title">{{ detail.title }}</text>
        <text class="desc">{{ detail.description }}</text>
        
        <view class="meta-row">
          <text class="meta-item">📅 {{ detail.createTime }}</text>
          <text class="meta-item">👁 {{ formatNumber(detail.views) }} 浏览</text>
        </view>

        <view class="action-row">
          <view class="action-btn" :class="{ active: isLiked }" @click="toggleLike">
            <text class="action-icon">❤️</text>
            <text class="action-num">{{ formatNumber(detail.likes) }}</text>
          </view>
          <view class="action-btn" :class="{ active: isCollected }" @click="toggleCollect">
            <text class="action-icon">⭐</text>
            <text class="action-num">{{ formatNumber(detail.collects) }}</text>
          </view>
          <view class="action-btn" @click="share">
            <text class="action-icon">📤</text>
            <text class="action-text">分享</text>
          </view>
        </view>
      </view>

      <!-- 内容区域 -->
      <view class="content-section">
        <view class="section-title">项目介绍</view>
        <view class="content-text">
          <text>这是一个优质的{{ category === 'web-design' ? '网页设计' : '毕业设计' }}项目。</text>
          <text>\n\n项目特点：</text>
          <text>\n• 代码结构清晰，易于理解和修改</text>
          <text>\n• 采用主流技术栈，符合行业规范</text>
          <text>\n• 包含完整的文档和使用说明</text>
          <text>\n• 支持多端适配，响应式设计</text>
          <text>\n\n技术栈：{{ detail.tags?.join('、') }}</text>
          <text>\n\n使用说明：\n下载源码后，按照README.md文件中的说明进行安装和运行。如有问题，欢迎在评论区留言。</text>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="footer">
        <button class="download-btn" @click="download">获取源码</button>
      </view>
    </view>

    <view v-else class="loading">
      <text>加载中...</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { mockData } from '@/utils/mock.js'
import { formatNumber, storage } from '@/utils/index.js'

const detail = ref(null)
const category = ref('')
const isLiked = ref(false)
const isCollected = ref(false)

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const { id, category: cat } = currentPage.options || currentPage.$route?.query || {}
  
  category.value = cat
  loadDetail(parseInt(id), cat)
  
  // 检查是否已点赞/收藏
  checkUserActions(parseInt(id))
})

const loadDetail = (id, cat) => {
  const list = cat === 'web-design' ? mockData.webDesignList : mockData.graduationList
  detail.value = list.find(item => item.id === id)
  
  if (!detail.value) {
    // 从其他列表查找
    const allItems = [...mockData.webDesignList, ...mockData.graduationList]
    detail.value = allItems.find(item => item.id === id)
  }
}

const checkUserActions = (id) => {
  const likedItems = storage.get('likedItems', [])
  const collectedItems = storage.get('collectedItems', [])
  isLiked.value = likedItems.includes(id)
  isCollected.value = collectedItems.includes(id)
}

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

const toggleLike = () => {
  const likedItems = storage.get('likedItems', [])
  if (isLiked.value) {
    const index = likedItems.indexOf(detail.value.id)
    if (index > -1) likedItems.splice(index, 1)
    detail.value.likes--
  } else {
    likedItems.push(detail.value.id)
    detail.value.likes++
    uni.showToast({ title: '点赞成功', icon: 'success' })
  }
  storage.set('likedItems', likedItems)
  isLiked.value = !isLiked.value
}

const toggleCollect = () => {
  const token = storage.get('token')
  if (!token) {
    uni.showModal({
      title: '提示',
      content: '请先登录后再收藏',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({ url: '/pages/login/login' })
        }
      }
    })
    return
  }
  
  const collectedItems = storage.get('collectedItems', [])
  if (isCollected.value) {
    const index = collectedItems.indexOf(detail.value.id)
    if (index > -1) collectedItems.splice(index, 1)
    detail.value.collects--
    uni.showToast({ title: '已取消收藏', icon: 'none' })
  } else {
    collectedItems.push(detail.value.id)
    detail.value.collects++
    uni.showToast({ title: '收藏成功', icon: 'success' })
  }
  storage.set('collectedItems', collectedItems)
  isCollected.value = !isCollected.value
}

const share = () => {
  uni.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline']
  })
}

const download = () => {
  uni.showModal({
    title: '获取源码',
    content: '请联系客服获取源码下载链接\n客服微信：ruobingcode',
    showCancel: false
  })
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.detail-content {
  background: #fff;
}

.cover {
  height: 400rpx;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 30rpx;
}

.cover-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.cover-tag {
  background: rgba(255,255,255,0.95);
  padding: 8rpx 20rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  color: #1F2937;
  font-weight: 500;
}

.header {
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.title {
  font-size: 40rpx;
  font-weight: bold;
  color: #1F2937;
  display: block;
  margin-bottom: 16rpx;
}

.desc {
  font-size: 28rpx;
  color: #6B7280;
  display: block;
  margin-bottom: 24rpx;
  line-height: 1.6;
}

.meta-row {
  display: flex;
  gap: 30rpx;
  margin-bottom: 24rpx;
}

.meta-item {
  font-size: 24rpx;
  color: #9CA3AF;
}

.action-row {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 30rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
}

.action-btn.active {
  background: #E3F2FD;
}

.action-btn.active .action-icon {
  filter: none;
}

.action-icon {
  font-size: 32rpx;
}

.action-num,
.action-text {
  font-size: 26rpx;
  color: #6B7280;
}

.action-btn.active .action-num,
.action-btn.active .action-text {
  color: #1976D2;
}

.content-section {
  padding: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #1F2937;
  margin-bottom: 20rpx;
  padding-left: 20rpx;
  border-left: 8rpx solid #FFD93D;
}

.content-text {
  font-size: 28rpx;
  color: #4B5563;
  line-height: 1.8;
  white-space: pre-wrap;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx 30rpx;
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
}

.download-btn {
  background: #FFD93D;
  color: #1F2937;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 50rpx;
  border: none;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  font-size: 28rpx;
  color: #6B7280;
}
</style>
