<template>
  <view class="page">

    <!-- Hero 邀请主视觉 -->
    <view class="hero">
      <view class="hero-deco deco-1"></view>
      <view class="hero-deco deco-2"></view>
      <view class="hero-deco deco-3"></view>
      <text class="hero-title">邀好友 · 赚佣金</text>
      <text class="hero-sub">好友完成回收，你得现金佣金</text>
      <view class="hero-stats">
        <view class="stat">
          <text class="stat-num">12</text>
          <text class="stat-label">已邀请（人）</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat">
          <text class="stat-num">¥680.00</text>
          <text class="stat-label">累计佣金（元）</text>
        </view>
      </view>
    </view>

    <!-- 邀请码卡片 -->
    <view class="invite-card">
      <view class="qr-wrap">
        <view class="qr-corner c-tl"></view>
        <view class="qr-corner c-tr"></view>
        <view class="qr-corner c-bl"></view>
        <view class="qr-corner c-br"></view>
        <view class="ph ph-qr">二维码 占位</view>
      </view>
      <text class="card-label">我的邀请码</text>
      <text class="code">{{ code }}</text>
      <view class="btn-row">
        <view class="btn-copy" @tap="copy">复制邀请码</view>
        <button class="btn-share" open-type="share">立即邀请好友</button>
      </view>
      <text class="card-tip">好友扫码或填邀请码，即绑定推荐关系</text>
    </view>

    <!-- 佣金说明 -->
    <view class="section-title">佣金说明</view>
    <view class="rule-card">
      <view class="rule" v-for="(r, i) in rules" :key="i">
        <view class="rule-no">{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</view>
        <text class="rule-text">{{ r }}</text>
      </view>
    </view>

    <!-- 区域代理 CTA -->
    <view class="agent-banner" @tap="goAgent">
      <view class="agent-deco a-deco-1"></view>
      <view class="agent-deco a-deco-2"></view>
      <view class="agent-badge">代理</view>
      <view class="agent-body">
        <text class="agent-title">申请区域代理</text>
        <text class="agent-sub">享团队抽成 · 佣金比例更高</text>
      </view>
      <view class="agent-arrow">›</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const goAgent = () => uni.navigateTo({ url: '/pages/agent/agent' })

// 静态写死（USE_MOCK=true，不调接口）
const code = ref('AH2026X8')
const rules = ref([
  '好友通过你的邀请码进入并估价，即绑定关系',
  '好友完成回收打款后，佣金自动入账钱包',
  '佣金比例：会员更高，区域代理享团队抽成'
])

const copy = () => uni.setClipboardData({ data: code.value })
</script>

<style scoped>
.page { padding: 0 24rpx 40rpx; background: #F5F5F3; min-height: 100vh; }

/* ---- Hero 主视觉 ---- */
.hero { position: relative; margin-top: 16rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 24rpx; padding: 48rpx 32rpx 120rpx; color: #fff; text-align: center; overflow: hidden; }
.hero-deco { position: absolute; border-radius: 999rpx; background: rgba(255, 255, 255, 0.08); }
.deco-1 { width: 240rpx; height: 240rpx; top: -80rpx; right: -60rpx; }
.deco-2 { width: 140rpx; height: 140rpx; bottom: 40rpx; left: -40rpx; }
.deco-3 { width: 60rpx; height: 60rpx; top: 40rpx; left: 60rpx; background: rgba(255, 255, 255, 0.12); }
.hero-title { display: block; font-size: 44rpx; font-weight: 700; letter-spacing: 2rpx; }
.hero-sub { display: block; font-size: 24rpx; opacity: 0.9; margin-top: 12rpx; }

.hero-stats { margin-top: 40rpx; display: flex; align-items: center; justify-content: center; }
.stat { display: flex; flex-direction: column; align-items: center; }
.stat-num { font-size: 40rpx; font-weight: 700; }
.stat-label { font-size: 22rpx; opacity: 0.85; margin-top: 6rpx; }
.stat-divider { width: 1rpx; height: 56rpx; background: rgba(255, 255, 255, 0.4); margin: 0 64rpx; }

/* ---- 邀请码卡片（压住 Hero 下沿） ---- */
.invite-card { position: relative; margin-top: -88rpx; margin-left: 16rpx; margin-right: 16rpx; background: #fff; border-radius: 24rpx; padding: 36rpx 32rpx 28rpx; display: flex; flex-direction: column; align-items: center; box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08); }

.qr-wrap { position: relative; width: 220rpx; height: 220rpx; }
.qr-corner { position: absolute; width: 40rpx; height: 40rpx; border: 4rpx solid #0BAE7E; }
.c-tl { top: -6rpx; left: -6rpx; border-right: none; border-bottom: none; border-top-left-radius: 12rpx; }
.c-tr { top: -6rpx; right: -6rpx; border-left: none; border-bottom: none; border-top-right-radius: 12rpx; }
.c-bl { bottom: -6rpx; left: -6rpx; border-right: none; border-top: none; border-bottom-left-radius: 12rpx; }
.c-br { bottom: -6rpx; right: -6rpx; border-left: none; border-top: none; border-bottom-right-radius: 12rpx; }

.ph { background: repeating-linear-gradient(45deg, #f0f0f0, #f0f0f0 10rpx, #fafafa 10rpx, #fafafa 20rpx); border: 1rpx dashed #d0d0d0; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-qr { width: 100%; height: 100%; border-radius: 12rpx; }

.card-label { margin-top: 24rpx; font-size: 24rpx; color: #8a8a8a; }
.code { font-size: 48rpx; font-weight: 700; color: #2C2C2A; letter-spacing: 6rpx; margin: 10rpx 0 24rpx; }

.btn-row { display: flex; align-items: center; justify-content: center; }
.btn-copy { background: #EAF8F2; color: #0BAE7E; font-size: 26rpx; padding: 16rpx 40rpx; border-radius: 999rpx; margin-right: 20rpx; }
.btn-share { background: #0BAE7E; color: #fff; font-size: 26rpx; line-height: 1.2; padding: 16rpx 44rpx; border-radius: 999rpx; margin: 0; }
.btn-share::after { border: none; }

.card-tip { margin-top: 24rpx; font-size: 22rpx; color: #B0AFA9; }

/* ---- 佣金说明 ---- */
.section-title { font-size: 28rpx; font-weight: 600; color: #2C2C2A; margin: 40rpx 8rpx 20rpx; }
.rule-card { background: #fff; border-radius: 20rpx; padding: 12rpx 28rpx; box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04); }
.rule { display: flex; align-items: flex-start; padding: 24rpx 0; }
.rule + .rule { border-top: 1rpx solid #F2F2F0; }
.rule-no { flex-shrink: 0; width: 48rpx; height: 48rpx; border-radius: 12rpx; background: #EAF8F2; color: #0BAE7E; font-size: 24rpx; font-weight: 600; display: flex; align-items: center; justify-content: center; margin-right: 20rpx; }
.rule-text { flex: 1; font-size: 26rpx; color: #3A3A37; line-height: 1.6; }

/* ---- 区域代理 CTA（主题色渐变横幅） ---- */
.agent-banner { position: relative; margin-top: 36rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 20rpx; padding: 32rpx 28rpx; display: flex; align-items: center; box-shadow: 0 8rpx 24rpx rgba(11, 174, 126, 0.35); overflow: hidden; }
.agent-deco { position: absolute; border-radius: 999rpx; background: rgba(255, 255, 255, 0.14); }
.a-deco-1 { width: 160rpx; height: 160rpx; top: -60rpx; right: -40rpx; }
.a-deco-2 { width: 80rpx; height: 80rpx; bottom: -30rpx; left: 160rpx; }

.agent-badge { flex-shrink: 0; width: 80rpx; height: 80rpx; border-radius: 20rpx; background: #fff; color: #0BAE7E; font-size: 26rpx; font-weight: 700; display: flex; align-items: center; justify-content: center; margin-right: 20rpx; box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.12); }
.agent-body { flex: 1; display: flex; flex-direction: column; }
.agent-title { color: #fff; font-size: 32rpx; font-weight: 700; letter-spacing: 1rpx; }
.agent-sub { color: rgba(255, 255, 255, 0.92); font-size: 22rpx; margin-top: 6rpx; }
.agent-arrow { flex-shrink: 0; width: 56rpx; height: 56rpx; border-radius: 999rpx; background: rgba(255, 255, 255, 0.25); color: #fff; font-size: 40rpx; line-height: 56rpx; text-align: center; margin-left: 20rpx; }
</style>
