<template>
  <view class="home">
    <!-- Hero：Logo 占位 + 标语 + 免费估价 CTA -->
    <view class="hero">
      <view class="ph ph-logo">Logo 占位</view>
      <view class="hero-text">
        <text class="hero-title">阿辉数码回收</text>
        <text class="hero-sub">高价回收 · 一键免费估价</text>
      </view>
      <button class="hero-cta" @tap="goFreeQuery">免费估价</button>
    </view>

    <!-- 报价涨跌榜 Banner（占位图 + 跳转报价tab） -->
    <view class="trend-banner" @tap="goQuotation">
      <view class="ph ph-banner">报价涨跌榜 配图占位</view>
      <view class="trend-info">
        <text class="trend-title">今日报价涨跌榜</text>
        <text class="trend-desc">iPhone 15 系列 ↑ 华为 Mate ↑ 小米 14 ↓</text>
      </view>
      <text class="trend-more">查看 ›</text>
    </view>

    <!-- 全新机回收 -->
    <view class="section">
      <view class="section-head">
        <text class="section-title">全新机回收</text>
        <text class="section-more" @tap="goQuotation">更多 ›</text>
      </view>
      <view class="card" v-for="(item, j) in newItems" :key="'n'+j" @tap="goQuotation">
        <view class="ph ph-img">图</view>
        <view class="card-body">
          <text class="card-name">{{ item.name }}</text>
          <text class="card-meta">{{ item.spec }}</text>
        </view>
        <text class="card-price">{{ item.price }}</text>
      </view>
    </view>

    <!-- 二手精品回收 -->
    <view class="section">
      <view class="section-head">
        <text class="section-title">二手精品回收</text>
        <text class="section-more" @tap="goQuotation">更多 ›</text>
      </view>
      <view class="card" v-for="(item, j) in usedItems" :key="'u'+j" @tap="goQuotation">
        <view class="ph ph-img">图</view>
        <view class="card-body">
          <text class="card-name">{{ item.name }}</text>
          <text class="card-meta">{{ item.condition }}</text>
        </view>
        <text class="card-price">{{ item.price }}</text>
      </view>
    </view>

    <view class="footer-tip">价格每日更新 · 最终以验机为准</view>
  </view>
</template>

<script setup>
import { onPullDownRefresh, onShareAppMessage } from '@dcloudio/uni-app'
import { USE_MOCK, SHARE_TITLE } from '@/utils/config'

// 静态写死数据（USE_MOCK=true，不调接口）
const newItems = [
  { name: 'iPhone 15 Pro Max', spec: '256G · 原色钛金属', price: '¥ 7890' },
  { name: '华为 Mate 60 Pro', spec: '512G · 雅川青', price: '¥ 5610' },
  { name: '小米 14 Ultra', spec: '16+1T · 龙晶蓝', price: '¥ 4980' }
]
const usedItems = [
  { name: 'iPhone 14', spec: '128G · 国行', condition: '95新 无划痕', price: '¥ 3650' },
  { name: 'iPad Air 5', spec: '64G · wifi版', condition: '99新 标配', price: '¥ 2780' },
  { name: 'AirPods Pro 2', spec: '二代 · USB-C', condition: '95新 单只', price: '¥ 890' }
]

const goFreeQuery = () => uni.navigateTo({ url: '/pages/free-query/free-query' })
const goQuotation = () => uni.switchTab({ url: '/pages/quotation/quotation' })

onPullDownRefresh(() => { uni.stopPullDownRefresh() })

onShareAppMessage(() => {
  const code = uni.getStorageSync('inviteCode') || ''
  return { title: SHARE_TITLE, path: `/pages/home/home?inviter=${code}` }
})
</script>

<style scoped>
.home { padding: 24rpx; }
/* Logo / 图片占位通用样式 */
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-logo { width: 120rpx; height: 120rpx; border-radius: 24rpx; flex-shrink: 0; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.ph-banner { width: 160rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }

.hero { background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 32rpx; display: flex; align-items: center; gap: 20rpx; color: #fff; }
.hero-text { flex: 1; display: flex; flex-direction: column; }
.hero-title { font-size: 36rpx; font-weight: 600; }
.hero-sub { font-size: 24rpx; opacity: 0.9; margin-top: 6rpx; }
.hero-cta { background: #fff; color: #04342C; border-radius: 999rpx; font-size: 26rpx; padding: 0 28rpx; height: 64rpx; line-height: 64rpx; margin: 0; }

.trend-banner { margin-top: 24rpx; background: #EAF8F2; border-radius: 16rpx; padding: 20rpx; display: flex; align-items: center; gap: 16rpx; }
.trend-info { flex: 1; display: flex; flex-direction: column; }
.trend-title { font-size: 28rpx; font-weight: 500; color: #04342C; }
.trend-desc { font-size: 22rpx; color: #4a7c6c; margin-top: 6rpx; }
.trend-more { color: #0BAE7E; font-size: 24rpx; }

.section { margin-top: 32rpx; }
.section-head { display: flex; justify-content: space-between; align-items: center; }
.section-title { font-size: 30rpx; font-weight: 600; color: #2C2C2A; }
.section-more { color: #0BAE7E; font-size: 24rpx; }

.card { background: #fff; border-radius: 12rpx; padding: 20rpx; margin-top: 16rpx; display: flex; align-items: center; gap: 16rpx; }
.card-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.card-name { color: #2C2C2A; font-size: 28rpx; }
.card-meta { color: #8a8a8a; font-size: 22rpx; margin-top: 6rpx; }
.card-price { color: #0BAE7E; font-weight: 600; font-size: 30rpx; }

.footer-tip { text-align: center; color: #9a9a9a; font-size: 22rpx; margin: 48rpx 0 24rpx; }
</style>
