<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">商品搜索</text></view>

    <view class="search">
      <view class="ph ph-banner">搜索配图占位</view>
      <input class="input" placeholder="搜索品牌 / 型号，如 iPhone 15" disabled />
    </view>

    <view class="section-title">搜索结果（参考）</view>
    <view class="row" v-for="(p, i) in results" :key="i">
      <view class="ph ph-img">图</view>
      <view class="body">
        <text class="name">{{ p.name }}</text>
        <text class="sub">{{ p.spec }}</text>
      </view>
      <text class="price">{{ p.price }}</text>
    </view>

    <button class="more" @tap="goList">查看全部产品 ›</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}
const goList = () => uni.navigateTo({ url: '/pages/query/product-list' })

// 静态写死（USE_MOCK=true，不调接口）
const results = ref([
  { name: 'iPhone 15 Pro Max', spec: '256G · 原色钛金属', price: '¥ 7890' },
  { name: 'iPhone 14', spec: '128G · 95新', price: '¥ 3650' },
  { name: '华为 Mate 60 Pro', spec: '512G · 雅川青', price: '¥ 5610' },
  { name: '小米 14 Ultra', spec: '16+1T · 龙晶蓝', price: '¥ 4980' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.search { display: flex; align-items: center; gap: 16rpx; padding: 24rpx 0; }
.ph-banner { width: 120rpx; height: 64rpx; border-radius: 12rpx; flex-shrink: 0; }
.input { flex: 1; background: #fff; border-radius: 999rpx; padding: 18rpx 28rpx; font-size: 26rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 16rpx 0; }
.row { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.name { font-size: 28rpx; color: #2C2C2A; }
.sub { font-size: 22rpx; color: #8a8a8a; margin-top: 6rpx; }
.price { color: #0BAE7E; font-weight: 600; font-size: 30rpx; }

.more { background: #EAF8F2; color: #0BAE7E; border-radius: 999rpx; margin-top: 24rpx; }
</style>
