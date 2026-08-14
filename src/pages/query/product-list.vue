<template>
  <view class="page">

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
.page { padding: 0 24rpx 24rpx; background: #F5F5F3; min-height: 100vh; }

.grid { display: flex; flex-wrap: wrap; padding-top: 16rpx; }
.cell { width: 330rpx; background: #fff; border-radius: 16rpx; padding: 16rpx 16rpx 20rpx; display: flex; flex-direction: column; align-items: center; margin-right: 24rpx; margin-bottom: 24rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05); box-sizing: border-box; }
.cell:nth-child(2n) { margin-right: 0; }
.ph-img { width: 100%; height: 200rpx; border-radius: 12rpx; }
.name { font-size: 28rpx; color: #2C2C2A; margin-top: 12rpx; text-align: center; font-weight: 500; }
.price { font-size: 32rpx; color: #0BAE7E; font-weight: 700; margin-top: 6rpx; }
.tag { font-size: 22rpx; color: #B0B0B0; margin-top: 4rpx; background: #F5F5F3; padding: 4rpx 16rpx; border-radius: 999rpx; }
.footer-tip { text-align: center; color: #B0B0B0; font-size: 22rpx; margin-top: 32rpx; padding-bottom: 24rpx; }
</style>
