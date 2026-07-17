<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">邀请好友</text></view>

    <view class="hero">
      <text class="hero-title">邀好友 · 赚佣金</text>
      <text class="hero-sub">好友完成回收，你得现金佣金</text>
    </view>

    <view class="card">
      <view class="ph ph-qr">二维码 占位</view>
      <view class="card-body">
        <text class="line">我的邀请码</text>
        <text class="code">{{ code }}</text>
        <text class="copy" @tap="copy">复制邀请码</text>
      </view>
    </view>

    <view class="section-title">佣金说明</view>
    <view class="rule" v-for="(r, i) in rules" :key="i">
      <text class="dot">·</text><text class="rule-text">{{ r }}</text>
    </view>

    <button class="agent" @tap="goAgent">申请区域代理 ›</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}
const goAgent = () => uni.navigateTo({ url: '/pages/agent/agent' })

// 静态写死（USE_MOCK=true，不调接口）
const code = ref('AH2026X8')
const rules = ref([
  '好友通过你的邀请码进入并估价，即绑定关系',
  '好友完成回收打款后，佣金自动入账钱包',
  '佣金比例：会员更高，区域代理享团队抽成'
])

const copy = () => uni.setClipboardData({ data: code.value })
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.hero { margin-top: 16rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 40rpx; color: #fff; text-align: center; }
.hero-title { display: block; font-size: 40rpx; font-weight: 700; }
.hero-sub { display: block; font-size: 24rpx; opacity: 0.9; margin-top: 12rpx; }

.card { margin-top: 32rpx; background: #fff; border-radius: 16rpx; padding: 28rpx; display: flex; gap: 24rpx; align-items: center; }
.ph-qr { width: 200rpx; height: 200rpx; border-radius: 12rpx; flex-shrink: 0; }
.card-body { flex: 1; display: flex; flex-direction: column; }
.line { font-size: 24rpx; color: #8a8a8a; }
.code { font-size: 40rpx; font-weight: 700; color: #2C2C2A; margin: 8rpx 0; letter-spacing: 2rpx; }
.copy { align-self: flex-start; background: #EAF8F2; color: #0BAE7E; font-size: 24rpx; padding: 10rpx 28rpx; border-radius: 999rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.rule { display: flex; align-items: flex-start; padding: 8rpx 0; }
.dot { color: #0BAE7E; margin-right: 12rpx; }
.rule-text { flex: 1; font-size: 26rpx; color: #2C2C2A; line-height: 1.5; }

.agent { background: #EAF8F2; color: #0BAE7E; border-radius: 999rpx; margin-top: 32rpx; }
</style>
