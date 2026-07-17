<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">收款方式</text></view>

    <view class="row" v-for="(m, i) in list" :key="i">
      <view class="ph ph-img">{{ m.icon }}</view>
      <view class="body">
        <text class="name">{{ m.name }}</text>
        <text class="account">{{ m.account }}</text>
      </view>
      <text class="tag" :class="m.default ? 'def' : ''">{{ m.default ? '默认' : '设为默认' }}</text>
    </view>

    <button class="add" @tap="goAdd">+ 新增收款方式</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}
const goAdd = () => uni.navigateTo({ url: '/pages/member/paymethod-add' })

// 静态写死（USE_MOCK=true，不调接口）
const list = ref([
  { name: '微信', account: 'wxid_****8231', icon: '微', default: true },
  { name: '支付宝', account: '138****6021', icon: '支', default: false }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.row { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-top: 16rpx; }
.ph-img { width: 80rpx; height: 80rpx; border-radius: 999rpx; font-size: 30rpx; color: #0BAE7E; flex-shrink: 0; }
.body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.name { font-size: 28rpx; color: #2C2C2A; }
.account { font-size: 24rpx; color: #8a8a8a; margin-top: 6rpx; }
.tag { font-size: 24rpx; color: #8a8a8a; }
.tag.def { color: #0BAE7E; }

.add { background: #EAF8F2; color: #0BAE7E; border-radius: 999rpx; margin-top: 32rpx; }
</style>
