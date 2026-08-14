<template>
  <view class="quotation">
    <!-- 商品搜索（占位，点击进入搜索页） -->
    <view class="search" @tap="goSearch">
      <input class="search-input" placeholder="搜索品牌 / 型号，如 iPhone 15" disabled />
    </view>

    <!-- 全新 / 二手 / 涨跌榜 -->
    <view class="tabs">
      <text v-for="t in tabs" :key="t.key" class="tab" :class="{ active: active === t.key }" @tap="switchTab(t.key)">{{ t.label }}</text>
    </view>

    <view class="list">
      <view class="row" v-for="(item, i) in activeList" :key="i">
        <view class="ph ph-img">图</view>
        <view class="row-body">
          <text class="row-name">{{ item.name }}</text>
          <text class="row-sub">{{ active === 'trend' ? '今日报价' : item.spec }}</text>
        </view>
        <text class="row-price">{{ item.price }}</text>
        <text v-if="active === 'trend'" class="row-trend" :class="item.trend">{{ item.trend === 'up' ? '↑' : '↓' }}</text>
      </view>
    </view>

    <view class="footer-tip">以上为参考报价 · 实际以验机检测结果为准</view>
    <tab-bar />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onShow, onShareAppMessage } from '@dcloudio/uni-app'
import { USE_MOCK } from '@/utils/config'

const tabs = [
  { key: 'newest', label: '全新' },
  { key: 'used', label: '二手' },
  { key: 'trend', label: '涨跌榜' }
]
const active = ref('newest')

// 静态写死数据（USE_MOCK=true，不调接口）
const dataMap = {
  newest: [
    { name: 'iPhone 15 Pro Max', spec: '256G · 原色钛金属', price: '¥ 7890' },
    { name: '华为 Mate 60 Pro', spec: '512G · 雅川青', price: '¥ 5610' },
    { name: '小米 14 Ultra', spec: '16+1T · 龙晶蓝', price: '¥ 4980' },
    { name: 'iPad Pro 2024', spec: '11寸 256G · wifi', price: '¥ 6120' }
  ],
  used: [
    { name: 'iPhone 14', spec: '128G · 95新 无划痕', price: '¥ 3650' },
    { name: 'iPhone 13', spec: '256G · 9成新', price: '¥ 2890' },
    { name: '华为 P60 Pro', spec: '8+256 · 靓机', price: '¥ 2680' },
    { name: '小米 13', spec: '12+256 · 小花', price: '¥ 1850' }
  ],
  trend: [
    { name: 'iPhone 15 Pro Max', price: '¥ 7890', trend: 'up' },
    { name: '华为 Mate 60 Pro', price: '¥ 5610', trend: 'up' },
    { name: '小米 14 Ultra', price: '¥ 4980', trend: 'down' },
    { name: 'iPad Air 5', price: '¥ 2780', trend: 'down' }
  ]
}

const activeList = ref(dataMap.newest)
const switchTab = (key) => { active.value = key; activeList.value = dataMap[key] }

const goSearch = () => uni.navigateTo({ url: '/pages/query/product-search' })

onShow(() => uni.hideTabBar({ animation: false }))

onShareAppMessage(() => {
  const code = uni.getStorageSync('inviteCode') || ''
  return { title: '阿辉数码回收 · 实时报价', path: `/pages/quotation/quotation?inviter=${code}` }
})
</script>

<style scoped>
.quotation { padding: 0 24rpx 24rpx; background: #FFFFFF; min-height: 100vh; }
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; margin-right: 24rpx; }

.search { display: flex; align-items: center; padding: 24rpx 0; }
.search-input { flex: 1; background: #F7F8FA; border-radius: 999rpx; padding: 18rpx 28rpx; font-size: 26rpx; color: #2C2C2A; }

.tabs { display: flex; padding-bottom: 24rpx; }
.tab { margin-right: 12rpx; padding: 12rpx 36rpx; border-radius: 999rpx; background: #F2F0EB; color: #8A8882; font-size: 26rpx; font-weight: 500; }
.tab:last-child { margin-right: 0; }
.tab.active { background: #0BAE7E; color: #fff; font-weight: 600; }

.list { }
.row { display: flex; align-items: center; background: #fff; border-radius: 12rpx; padding: 24rpx 20rpx; margin-bottom: 16rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }
.row-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; margin-right: 20rpx; }
.row-name { color: #2C2C2A; font-size: 30rpx; font-weight: 500; }
.row-sub { color: #B0B0B0; font-size: 24rpx; margin-top: 8rpx; }
.row-price { color: #0BAE7E; font-weight: 700; font-size: 32rpx; white-space: nowrap; }
.row-trend { margin-left: 8rpx; font-size: 32rpx; font-weight: 700; }
.row-trend.up { color: #0BAE7E; }
.row-trend.down { color: #D9534F; }

.footer-tip { text-align: center; color: #B0B0B0; font-size: 22rpx; margin-top: 32rpx; padding-bottom: 24rpx; }
</style>
