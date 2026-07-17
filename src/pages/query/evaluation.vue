<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">评估</text></view>

    <view class="card">
      <view class="ph ph-banner">评估结论 配图占位</view>
      <view class="summary">
        <text class="line">品牌型号：{{ info.brand }} {{ info.model }}</text>
        <text class="line">成色：{{ info.condition }}</text>
        <text class="line">电池健康：{{ info.battery }}</text>
        <text class="line">功能：{{ info.func }}</text>
      </view>
    </view>

    <view class="result">
      <text class="result-title">预估回收价（参考）</text>
      <text class="result-price">¥ {{ price }}</text>
      <text class="result-hint">最终价格以验机检测结果为准</text>
      <button class="cta" @tap="goOrder">一键下单</button>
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
const goOrder = () => uni.navigateTo({ url: '/pages/order/create' })

// 静态写死（USE_MOCK=true，不调接口）
const info = ref({ brand: 'iPhone', model: '15 Pro Max', condition: '95新', battery: '92%', func: '全部正常' })
const price = ref('3200')
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.card { margin-top: 16rpx; background: #fff; border-radius: 16rpx; padding: 24rpx; display: flex; gap: 20rpx; align-items: center; }
.ph-banner { width: 200rpx; height: 150rpx; border-radius: 12rpx; flex-shrink: 0; }
.summary { flex: 1; display: flex; flex-direction: column; }
.line { font-size: 26rpx; color: #2C2C2A; padding: 6rpx 0; }

.result { margin-top: 32rpx; background: #EAF8F2; border-radius: 16rpx; padding: 40rpx; text-align: center; }
.result-title { display: block; color: #085041; font-size: 26rpx; }
.result-price { display: block; font-size: 64rpx; font-weight: 700; color: #0BAE7E; margin: 12rpx 0; }
.result-hint { display: block; font-size: 22rpx; color: #4a7c6c; }
.cta { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 24rpx; }
</style>
