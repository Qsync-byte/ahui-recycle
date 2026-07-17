<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">品牌</text></view>

    <view class="hero">
      <view class="ph ph-logo">Logo 占位</view>
      <view class="hero-text">
        <text class="hero-name">阿辉数码回收</text>
        <text class="hero-slogan">高价回收 · 透明放心</text>
      </view>
    </view>

    <view class="story">
      <text class="story-title">关于我们</text>
      <text class="story-body">阿辉数码回收专注二手数码高价回收，提供免费估价、上门回收、验机透明、秒级到账的一站式服务。每一台旧机都经过标准检测流程，价格公开透明。</text>
    </view>

    <view class="section-title">我们的优势</view>
    <view class="adv" v-for="(a, i) in advs" :key="i">
      <view class="ph ph-img">图</view>
      <view class="adv-body">
        <text class="adv-name">{{ a.name }}</text>
        <text class="adv-desc">{{ a.desc }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}

// 静态写死（USE_MOCK=true，不调接口）
const advs = ref([
  { name: '高价回收', desc: '实时行情报价，高于市场均价' },
  { name: '免费上门', desc: '同城预约上门，省时省心' },
  { name: '验机透明', desc: '检测项公开，价格看得见' },
  { name: '秒级到账', desc: '确认收货后极速打款' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.hero { margin-top: 16rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 40rpx; display: flex; align-items: center; gap: 24rpx; color: #fff; }
.ph-logo { width: 120rpx; height: 120rpx; border-radius: 24rpx; }
.hero-text { display: flex; flex-direction: column; }
.hero-name { font-size: 36rpx; font-weight: 600; }
.hero-slogan { font-size: 24rpx; opacity: 0.9; margin-top: 8rpx; }

.story { margin-top: 32rpx; background: #fff; border-radius: 16rpx; padding: 28rpx; }
.story-title { display: block; font-size: 30rpx; font-weight: 600; color: #2C2C2A; margin-bottom: 12rpx; }
.story-body { display: block; font-size: 26rpx; color: #5F5E5A; line-height: 1.6; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.adv { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.adv-body { display: flex; flex-direction: column; }
.adv-name { font-size: 28rpx; color: #2C2C2A; }
.adv-desc { font-size: 24rpx; color: #8a8a8a; margin-top: 6rpx; }
</style>
