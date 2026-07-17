<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">芯片查询</text></view>

    <view class="search">
      <input class="input" v-model="model" placeholder="输入型号，如 iPhone 15 Pro Max" />
      <button class="btn" @tap="query">查询</button>
    </view>

    <view class="result">
      <view class="ph ph-card">芯片 / 主板 配图占位</view>
      <view class="line"><text class="k">型号</text><text class="v">{{ result.model }}</text></view>
      <view class="line"><text class="k">芯片</text><text class="v">{{ result.chip }}</text></view>
      <view class="line"><text class="k">工艺</text><text class="v">{{ result.process }}</text></view>
      <view class="line"><text class="k">参考回收价</text><text class="v price">{{ result.price }}</text></view>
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

const model = ref('iPhone 15 Pro Max')
// 静态写死（USE_MOCK=true，不调接口）
const result = ref({ model: 'iPhone 15 Pro Max', chip: 'Apple A17 Pro', process: '3nm', price: '¥ 7890' })

const query = () => {
  if (!model.value) return uni.showToast({ title: '请输入型号', icon: 'none' })
  uni.showToast({ title: '查询完成（演示）', icon: 'none' })
}
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.search { display: flex; gap: 16rpx; align-items: center; margin-top: 16rpx; }
.input { flex: 1; background: #fff; border-radius: 999rpx; padding: 18rpx 28rpx; font-size: 26rpx; }
.btn { background: #0BAE7E; color: #fff; border-radius: 999rpx; font-size: 26rpx; margin: 0; padding: 0 36rpx; height: 72rpx; line-height: 72rpx; }

.result { margin-top: 32rpx; background: #fff; border-radius: 16rpx; padding: 24rpx; }
.ph-card { width: 100%; height: 320rpx; border-radius: 16rpx; }
.line { display: flex; justify-content: space-between; padding: 14rpx 0; }
.k { color: #8a8a8a; font-size: 26rpx; }
.v { color: #2C2C2A; font-size: 28rpx; }
.v.price { color: #0BAE7E; font-weight: 600; }
</style>
