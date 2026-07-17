<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">透明修宝典</text></view>

    <view class="banner">
      <view class="ph ph-wide">修宝科普 配图占位</view>
    </view>

    <view class="section-title">二手数码保值与维修科普</view>
    <view class="card" v-for="(g, i) in list" :key="i">
      <view class="ph ph-img">图</view>
      <view class="card-body">
        <text class="card-title">{{ g.title }}</text>
        <text class="card-desc">{{ g.desc }}</text>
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
const list = ref([
  { title: '电池健康度影响多大', desc: '低于 80% 明显折价，建议回收前评估。' },
  { title: '屏幕原装与否怎么看', desc: '原装屏保值更高，第三方屏需如实标注。' },
  { title: '进水机还能回收吗', desc: '可以，但需说明，价格按主板状态评估。' },
  { title: '如何避免回收踩坑', desc: '选透明验机、到账前不付任何费用。' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.banner { margin-top: 16rpx; }
.ph-wide { width: 100%; height: 220rpx; border-radius: 16rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.card { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.ph-img { width: 120rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }
.card-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.card-title { font-size: 28rpx; color: #2C2C2A; }
.card-desc { font-size: 24rpx; color: #8a8a8a; margin-top: 8rpx; line-height: 1.5; }
</style>
