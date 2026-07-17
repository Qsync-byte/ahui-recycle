<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">我的钱包</text></view>

    <view class="balance">
      <text class="label">账户余额（元）</text>
      <text class="amount">{{ balance }}</text>
      <button class="withdraw" @tap="goWithdraw">提现</button>
    </view>

    <view class="menu">
      <view class="menu-item" @tap="goWithdraw"><text>提现记录</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goPaymethod"><text>收款方式</text><text class="arrow">›</text></view>
    </view>

    <view class="tip">佣金与回收款项将打入此处，可提现至微信 / 支付宝</view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}
const goWithdraw = () => uni.navigateTo({ url: '/pages/member/withdrawal' })
const goPaymethod = () => uni.navigateTo({ url: '/pages/member/paymethod' })

// 静态写死（USE_MOCK=true，不调接口）
const balance = ref('1280.50')
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.balance { margin-top: 16rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 40rpx; color: #fff; }
.label { display: block; font-size: 24rpx; opacity: 0.9; }
.amount { display: block; font-size: 64rpx; font-weight: 700; margin: 12rpx 0; }
.withdraw { display: inline-block; background: #fff; color: #04342C; border-radius: 999rpx; font-size: 26rpx; padding: 0 36rpx; height: 64rpx; line-height: 64rpx; margin: 0; }

.menu { margin-top: 32rpx; background: #fff; border-radius: 12rpx; overflow: hidden; }
.menu-item { display: flex; justify-content: space-between; padding: 28rpx 24rpx; border-bottom: 1rpx solid #eee; }
.arrow { color: #aaa; }

.tip { text-align: center; color: #9a9a9a; font-size: 22rpx; margin-top: 32rpx; }
</style>
