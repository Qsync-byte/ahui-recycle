<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">产品列表</text></view>

    <view class="grid">
      <view class="cell" v-for="(p, i) in list" :key="i">
        <view class="ph ph-img">图</view>
        <text class="name">{{ p.name }}</text>
        <text class="price">{{ p.price }}</text>
        <text class="tag">{{ p.tag }}</text>
      </view>
    </view>
    <view class="footer-tip">以上为参考报价 · 实际以验机为准</view>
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
  { name: 'iPhone 15 Pro Max', price: '¥ 7890', tag: '全新' },
  { name: 'iPhone 14', price: '¥ 3650', tag: '二手 95新' },
  { name: '华为 Mate 60 Pro', price: '¥ 5610', tag: '全新' },
  { name: '华为 P60 Pro', price: '¥ 2680', tag: '二手 靓机' },
  { name: '小米 14 Ultra', price: '¥ 4980', tag: '全新' },
  { name: '小米 13', price: '¥ 1850', tag: '二手 小花' },
  { name: 'iPad Air 5', price: '¥ 2780', tag: '二手 99新' },
  { name: 'AirPods Pro 2', price: '¥ 890', tag: '二手 单只' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.grid { display: flex; flex-wrap: wrap; gap: 16rpx; margin-top: 8rpx; }
.cell { width: calc(50% - 8rpx); background: #fff; border-radius: 12rpx; padding: 20rpx; display: flex; flex-direction: column; align-items: center; }
.ph-img { width: 100%; height: 180rpx; border-radius: 12rpx; }
.name { font-size: 26rpx; color: #2C2C2A; margin-top: 12rpx; text-align: center; }
.price { font-size: 30rpx; color: #0BAE7E; font-weight: 600; margin-top: 8rpx; }
.tag { font-size: 20rpx; color: #8a8a8a; margin-top: 4rpx; }
.footer-tip { text-align: center; color: #9a9a9a; font-size: 22rpx; margin-top: 32rpx; }
</style>
