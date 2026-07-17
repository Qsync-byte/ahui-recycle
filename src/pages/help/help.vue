<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">帮助中心</text></view>

    <view class="entry" v-for="(e, i) in entries" :key="i" @tap="go(e.url)">
      <view class="ph ph-img">图</view>
      <view class="entry-body">
        <text class="entry-name">{{ e.name }}</text>
        <text class="entry-desc">{{ e.desc }}</text>
      </view>
      <text class="arrow">›</text>
    </view>

    <view class="section-title">常见问题</view>
    <view class="faq" v-for="(f, i) in faqs" :key="i">
      <text class="q">Q：{{ f.q }}</text>
      <text class="a">A：{{ f.a }}</text>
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
const go = (url) => uni.navigateTo({ url })

// 静态写死（USE_MOCK=true，不调接口）
const entries = ref([
  { name: '回收疑问指导', desc: '估价 / 寄送 / 打款常见问题', url: '/pages/help/faq' },
  { name: '透明修宝典', desc: '二手数码维修与保值科普', url: '/pages/help/guide' },
  { name: '考试练习', desc: '代理 / 验机知识自测', url: '/pages/help/exam' }
])
const faqs = ref([
  { q: '估价后一定会回收吗？', a: '不会，估价免费且无任何义务。' },
  { q: '多久能收到打款？', a: '验机无误后通常 24 小时内到账。' },
  { q: '寄送要自己付邮费吗？', a: '支持到付与上门，均无需垫付。' }
])
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.entry { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-top: 16rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.entry-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.entry-name { font-size: 28rpx; color: #2C2C2A; }
.entry-desc { font-size: 24rpx; color: #8a8a8a; margin-top: 6rpx; }
.arrow { color: #aaa; font-size: 36rpx; }

.section-title { font-size: 26rpx; color: #5F5E5A; margin: 32rpx 0 16rpx; }
.faq { background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.q { display: block; font-size: 27rpx; color: #2C2C2A; font-weight: 500; }
.a { display: block; font-size: 25rpx; color: #5F5E5A; margin-top: 10rpx; line-height: 1.5; }
</style>
