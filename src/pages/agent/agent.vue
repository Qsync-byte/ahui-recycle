<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">区域代理</text></view>

    <view class="hero">
      <text class="hero-title">区域代理招募</text>
      <text class="hero-sub">轻资产创业 · 团队抽成 · 总部扶持</text>
    </view>

    <view class="section-title">代理权益</view>
    <view class="right" v-for="(r, i) in rights" :key="i">
      <view class="ph ph-img">图</view>
      <view class="right-body">
        <text class="right-name">{{ r.name }}</text>
        <text class="right-desc">{{ r.desc }}</text>
      </view>
    </view>

    <view class="section-title">申请条件</view>
    <view class="cond" v-for="(c, i) in conds" :key="i">
      <text class="dot">·</text><text class="cond-text">{{ c }}</text>
    </view>

    <button class="submit" @tap="apply">提交申请（演示）</button>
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
  { name: '团队抽成', desc: '下级邀请回收，享长期佣金抽成' },
  { name: '区域保护', desc: '授权区域内独家运营名额' },
  { name: '总部扶持', desc: '物料 / 培训 / 系统全支持' }
])
const conds = ref([
  '认同品牌，有本地推广资源',
  '完成线上代理考试（见帮助中心）',
  '提交真实联系方式，等待审核'
])

const apply = () => uni.showToast({ title: '已提交（演示）', icon: 'none' })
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

.cond { display: flex; align-items: flex-start; padding: 8rpx 0; }
.dot { color: #0BAE7E; margin-right: 12rpx; }
.cond-text { flex: 1; font-size: 26rpx; color: #2C2C2A; line-height: 1.5; }

.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }
</style>
