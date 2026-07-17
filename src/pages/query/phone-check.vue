<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">手机检测</text></view>

    <view class="phone">
      <view class="ph ph-card">手机正面 配图占位</view>
      <text class="hint">对准手机完成自动检测（示意图）</text>
    </view>

    <view class="section-title">检测项（参考）</view>
    <view class="item" v-for="(c, i) in checks" :key="i">
      <text class="item-name">{{ c.name }}</text>
      <text class="item-status" :class="c.ok ? 'ok' : 'bad'">{{ c.ok ? '正常' : '异常' }}</text>
    </view>

    <button class="submit" @tap="runCheck">开始检测</button>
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
const checks = ref([
  { name: '外观 / 屏幕', ok: true },
  { name: '电池健康', ok: true },
  { name: '摄像头', ok: true },
  { name: '主板 / 信号', ok: false },
  { name: '面容 / 指纹', ok: true }
])

const runCheck = () => uni.showToast({ title: '检测完成（演示）', icon: 'none' })
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.phone { margin-top: 16rpx; }
.ph-card { width: 100%; height: 420rpx; border-radius: 16rpx; }
.hint { display: block; text-align: center; color: #8a8a8a; font-size: 22rpx; margin-top: 12rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.item { display: flex; justify-content: space-between; background: #fff; border-radius: 12rpx; padding: 24rpx; margin-bottom: 12rpx; }
.item-name { color: #2C2C2A; font-size: 28rpx; }
.item-status { font-size: 26rpx; }
.item-status.ok { color: #0BAE7E; }
.item-status.bad { color: #D9534F; }

.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 24rpx; }
</style>
