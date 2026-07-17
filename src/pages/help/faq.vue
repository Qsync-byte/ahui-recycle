<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">回收疑问指导</text></view>

    <view class="faq" v-for="(f, i) in list" :key="i">
      <text class="q">Q：{{ f.q }}</text>
      <text class="a">A：{{ f.a }}</text>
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
  { q: '哪些设备可以回收？', a: '手机、平板、笔记本、手表耳机等主流品牌数码产品。' },
  { q: '估价免费吗？', a: '完全免费，且估价后无任何回收义务。' },
  { q: '回收价格怎么定？', a: '以品牌型号、成色、功能、行情综合评估，验机后确定。' },
  { q: '寄送安全吗？', a: '支持到付与上门，物流全程可追踪，签收即投保。' },
  { q: '打款方式？', a: '可提现至微信 / 支付宝，验机无误后 24h 内到账。' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.faq { background: #fff; border-radius: 12rpx; padding: 24rpx; margin-top: 16rpx; }
.q { display: block; font-size: 28rpx; color: #2C2C2A; font-weight: 500; }
.a { display: block; font-size: 26rpx; color: #5F5E5A; margin-top: 12rpx; line-height: 1.6; }
</style>
