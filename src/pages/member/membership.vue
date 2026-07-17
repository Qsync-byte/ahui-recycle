<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">开通会员</text></view>

    <view class="hero">
      <text class="hero-title">阿辉会员</text>
      <text class="hero-sub">回收价更优 · 专属客服 · 佣金加成</text>
    </view>

    <view class="section-title">会员权益</view>
    <view class="right" v-for="(r, i) in rights" :key="i">
      <view class="ph ph-img">图</view>
      <view class="right-body">
        <text class="right-name">{{ r.name }}</text>
        <text class="right-desc">{{ r.desc }}</text>
      </view>
    </view>

    <button class="submit" @tap="open">立即开通（演示）</button>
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
const rights = ref([
  { name: '回收加价', desc: '会员专属报价，每台多赚 30~80 元' },
  { name: '佣金加成', desc: '邀请好友回收，佣金比例更高' },
  { name: '专属客服', desc: '一对一回收顾问，极速响应' },
  { name: '免费寄修', desc: '会员享每年 N 次免费邮寄回收' }
])

const open = () => uni.showToast({ title: '会员开通（演示）', icon: 'none' })
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.hero { margin-top: 16rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 40rpx; color: #fff; text-align: center; }
.hero-title { display: block; font-size: 40rpx; font-weight: 700; }
.hero-sub { display: block; font-size: 24rpx; opacity: 0.9; margin-top: 12rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.right { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.right-body { display: flex; flex-direction: column; }
.right-name { font-size: 28rpx; color: #2C2C2A; }
.right-desc { font-size: 24rpx; color: #8a8a8a; margin-top: 6rpx; }

.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }
</style>
