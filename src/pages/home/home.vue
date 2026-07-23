<template>
  <view class="home">
    <!-- Hero：仅展示 banner 图 -->
    <view class="hero">
      <image class="hero-img" :src="bannerImg" mode="widthFix" />
    </view>

    <!-- 官方平台：微信 / 抖音 / 快手 logo 展示 -->
    <view class="platforms">
      <view class="platform-list">
        <view class="platform-item" v-for="(p, i) in platforms" :key="i">
          <image class="platform-logo" :src="p.logo" mode="aspectFill" />
          <text class="platform-name">{{ p.name }}</text>
        </view>
      </view>
    </view>

    <!-- 附近门店 -->
    <view class="store-card">
      <view class="store-brand" aria-hidden="true">
        <text class="store-brand-icon">♻</text>
        <text class="store-brand-name">数码回收</text>
      </view>

      <view class="store-content">
        <view class="store-row store-heading">
          <view class="store-title-wrap">
            <text class="store-tag">附近门店</text>
            <text class="store-title">{{ store.name }}</text>
            <text class="store-distance">({{ store.distance }})</text>
          </view>
          <text class="store-action" hover-class="action-hover" @tap.stop="openStoreLocation">导航</text>
        </view>

        <view class="store-row" v-for="contact in store.contacts" :key="contact.phone">
          <text class="store-detail store-contact">
            {{ contact.name }}/{{ contact.phone }}({{ contact.note }})
          </text>
          <text class="store-action" hover-class="action-hover" @tap.stop="callPhone(contact.phone)">拨号</text>
        </view>

        <view class="store-row">
          <text class="store-detail store-address">{{ store.address }}</text>
          <text class="store-action" hover-class="action-hover" @tap.stop="copyAddress">复制</text>
        </view>
      </view>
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
import { onLoad, onPullDownRefresh, onShareAppMessage } from '@dcloudio/uni-app'
import { USE_MOCK, SHARE_TITLE } from '@/utils/config'

// 官方平台 logo（静态资源，@/static/logos 下）
import wxLogo from '@/static/logos/wx_logo.png'
import dyLogo from '@/static/logos/dy_logo.png'
import ksLogo from '@/static/logos/ks_logo.png'
import qqLogo from '@/static/logos/qq_logo.png'
import bannerImg from '@/static/banner/banner.jpg'

// 静态写死数据（USE_MOCK=true，不调接口）
const platforms = [
  { name: '微信交流群', logo: wxLogo },
  { name: '阿辉抖音', logo: dyLogo },
  { name: '阿辉快手', logo: ksLogo },
  { name: '阿辉QQ', logo: qqLogo }
]
const store = {
  name: '阿辉数码回收',
  distance: '1045KM',
  latitude: 22.5368,
  longitude: 114.0828,
  address: '广东省深圳市福田区深南中路下步庙北区',
  contacts: [
    { name: '阿辉', phone: '16777377772', note: '微信同号' },
    { name: '果弟', phone: '19892222222', note: '国产负责人' }
  ]
}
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

const goQuotation = () => uni.switchTab({ url: '/pages/quotation/quotation' })
const callPhone = (phoneNumber) => uni.makePhoneCall({ phoneNumber })
const copyAddress = () => {
  uni.setClipboardData({
    data: store.address,
    success: () => uni.showToast({ title: '地址已复制', icon: 'success' })
  })
}
const openStoreLocation = () => {
  uni.openLocation({
    latitude: store.latitude,
    longitude: store.longitude,
    name: store.name,
    address: store.address,
    scale: 18
  })
}

onLoad(() => {

})

onPullDownRefresh(() => { uni.stopPullDownRefresh() })

onShareAppMessage(() => {
  const code = uni.getStorageSync('inviteCode') || ''
  return { title: SHARE_TITLE, path: `/pages/home/home?inviter=${code}` }
})
</script>

<style scoped>
.home { padding: 24rpx; min-height: 100vh; background: linear-gradient(180deg, #00D08F 0%, #00D08F 12%, #CFF6E9 60%, #FFFFFF 100%); }
/* Logo / 图片占位通用样式 */
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-logo { width: 120rpx; height: 120rpx; border-radius: 24rpx; flex-shrink: 0; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.ph-banner { width: 160rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }

.hero { border-radius: 16rpx; overflow: hidden; box-shadow: 0 8rpx 24rpx rgba(0, 168, 120, 0.25); }
.hero-img { width: 100%; display: block; }
.hero-text { flex: 1; display: flex; flex-direction: column; }
.hero-title { font-size: 36rpx; font-weight: 600; }
.hero-sub { font-size: 24rpx; opacity: 0.9; margin-top: 6rpx; }
.hero-cta { background: #fff; color: #04342C; border-radius: 999rpx; font-size: 26rpx; padding: 0 28rpx; height: 64rpx; line-height: 64rpx; margin: 0; }

.platforms { margin-top: 24rpx; border-radius: 16rpx; padding: 10rpx; }
.platform-list { display: flex; justify-content: space-around; }
.platform-item { display: flex; flex-direction: column; align-items: center; }
.plat-hover { transform: scale(0.93); opacity: 0.85; }
.platform-logo { width: 150rpx; height: 150rpx; border-radius: 24rpx; overflow: hidden; box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.12); }
.platform-name { font-size: 24rpx; color: #2C2C2A; font-weight: 500; margin-top: 16rpx; }

.store-card { margin-top: 24rpx; padding: 22rpx 14rpx; background: transparent; border-radius: 8rpx; box-shadow: 0 12rpx 30rpx rgba(4, 52, 44, 0.28); display: flex; align-items: center; box-sizing: border-box; }
.store-brand { width: 116rpx; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #0BAE7E; }
.store-brand-icon { font-size: 64rpx; line-height: 1; }
.store-brand-name { margin-top: 5rpx; font-size: 18rpx; font-weight: 600; color: #07845F; }
.store-content { min-width: 0; flex: 1; }
.store-row { min-width: 0; height: 54rpx; display: flex; align-items: center; }
.store-heading { height: 58rpx; }
.store-title-wrap { min-width: 0; flex: 1; display: flex; align-items: center; }
.store-tag { flex-shrink: 0; margin-right: 10rpx; padding: 3rpx 9rpx; background: linear-gradient(135deg, #FFB13B 0%, #FF5F75 100%); border-radius: 6rpx; box-shadow: 0 4rpx 10rpx rgba(255, 95, 117, 0.3); color: #fff; font-size: 19rpx; font-weight: 600; line-height: 28rpx; }
.store-title { flex-shrink: 0; color: #24272C; font-size: 29rpx; font-weight: 600; }
.store-distance { min-width: 0; margin-left: 8rpx; color: #90979F; font-size: 21rpx; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.store-detail { min-width: 0; flex: 1; color: #1F2328; font-size: 25rpx; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.store-address { font-size: 24rpx; }
.store-action { width: 72rpx; height: 40rpx; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #61BDFF 0%, #347BF3 100%); border-radius: 8rpx; box-shadow: 0 5rpx 12rpx rgba(52, 123, 243, 0.3); color: #fff; font-size: 21rpx; font-weight: 600; line-height: 40rpx; }
.action-hover { opacity: 0.82; transform: scale(0.95); box-shadow: 0 2rpx 6rpx rgba(52, 123, 243, 0.24); }

.trend-banner { margin-top: 24rpx; background: #CFF6E9; border-radius: 16rpx; padding: 20rpx; display: flex; align-items: center; gap: 16rpx; }
.trend-info { flex: 1; display: flex; flex-direction: column; }
.trend-title { font-size: 28rpx; font-weight: 500; color: #04342C; }
.trend-desc { font-size: 22rpx; color: #00A878; margin-top: 6rpx; }
.trend-more { color: #00D08F; font-size: 24rpx; }

.section { margin-top: 32rpx; }
.section-head { display: flex; justify-content: space-between; align-items: center; }
.section-title { font-size: 30rpx; font-weight: 600; color: #2C2C2A; }
.section-more { color: #00D08F; font-size: 24rpx; }

.card { background: #fff; border-radius: 12rpx; padding: 20rpx; margin-top: 16rpx; display: flex; align-items: center; gap: 16rpx; }
.card-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.card-name { color: #2C2C2A; font-size: 28rpx; }
.card-meta { color: #8a8a8a; font-size: 22rpx; margin-top: 6rpx; }
.card-price { color: #00D08F; font-weight: 600; font-size: 30rpx; }

.footer-tip { text-align: center; color: #9a9a9a; font-size: 22rpx; margin: 48rpx 0 24rpx; }
</style>
