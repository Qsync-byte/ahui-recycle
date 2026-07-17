<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">提现记录</text></view>

    <view class="row" v-for="(w, i) in list" :key="i">
      <view class="body">
        <text class="amount">- {{ w.amount }}</text>
        <text class="time">{{ w.time }}</text>
      </view>
      <text class="status" :class="'st-'+w.status">{{ statusText(w.status) }}</text>
    </view>
    <view class="empty" v-if="!list.length">暂无提现记录</view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}
const statusMap = ['处理中', '已到账', '已驳回']
const statusText = (s) => statusMap[s] || '未知'

// 静态写死（USE_MOCK=true，不调接口）
const list = ref([
  { amount: '500.00', time: '2026-07-15 14:20', status: 1 },
  { amount: '300.00', time: '2026-07-10 09:05', status: 1 },
  { amount: '200.00', time: '2026-07-02 21:38', status: 0 }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.row { display: flex; align-items: center; justify-content: space-between; background: #fff; border-radius: 12rpx; padding: 24rpx; margin-top: 16rpx; }
.body { display: flex; flex-direction: column; }
.amount { font-size: 30rpx; color: #2C2C2A; font-weight: 500; }
.time { font-size: 22rpx; color: #8a8a8a; margin-top: 6rpx; }
.status { font-size: 24rpx; }
.st-0 { color: #D9534F; }
.st-1 { color: #0BAE7E; }
.st-2 { color: #8a8a8a; }

.empty { text-align: center; color: #888780; padding: 80rpx 0; }
</style>
