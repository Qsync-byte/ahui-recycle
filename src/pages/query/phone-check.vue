<template>
  <view class="page">

    <!-- 手机信息 Hero -->
    <view class="hero">
      <view class="hero-deco hd-1"></view>
      <view class="hero-deco hd-2"></view>
      <view class="hero-deco hd-3"></view>
      <view class="brand-avatar"><text>{{ brandChar }}</text></view>
      <text class="brand-name">{{ info.brand || '未知品牌' }}</text>
      <text class="model-name">{{ info.model || '未能识别型号' }}</text>
      <text class="os-line">{{ info.system }} · {{ info.platform }}</text>
    </view>

    <!-- 设备信息 -->
    <view class="card">
      <view class="card-title">设备信息</view>
      <view class="info-row" v-for="(r, i) in rows" :key="i">
        <text class="info-label">{{ r.label }}</text>
        <text class="info-value" :class="{ dim: !r.value }">{{ r.value || '—' }}</text>
      </view>
    </view>

    <!-- 检测项 -->
    <view class="card">
      <view class="card-title">检测项（参考）</view>
      <view class="item" v-for="(c, i) in checks" :key="i">
        <view class="item-left">
          <text class="item-icon">{{ c.icon }}</text>
          <text class="item-name">{{ c.name }}</text>
        </view>
        <text class="item-status" :class="c.state">{{ statusText(c.state) }}</text>
      </view>
    </view>

    <button class="submit" @tap="runCheck">开始检测</button>
    <view class="footer-tip">检测结果仅供参考 · 实际以工程师验机为准</view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 设备信息（进入页面自动读取，USE_MOCK=true 不调接口）
const info = ref({})

const loadDeviceInfo = () => {
  try {
    const s = uni.getSystemInfoSync()
    info.value = {
      brand: s.brand || '未知',
      model: s.model || '未能识别型号',
      system: s.system || '',
      platform: s.platform || '',
      version: s.version || '',
      screen: s.screenWidth ? s.screenWidth + ' × ' + s.screenHeight : ''
    }
  } catch (e) {
    info.value = { brand: '未知', model: '未能识别型号', system: '', platform: '' }
  }
}
loadDeviceInfo()

const brandChar = computed(() => {
  const b = (info.value.brand || '').trim()
  return b ? b.charAt(0).toUpperCase() : '?'
})

const rows = computed(() => [
  { label: '品牌', value: info.value.brand },
  { label: '型号', value: info.value.model },
  { label: '系统版本', value: info.value.system },
  { label: '运行平台', value: info.value.platform },
  { label: '屏幕分辨率', value: info.value.screen },
  { label: '微信版本', value: info.value.version }
])

// 检测项（state: idle 待检测 / checking 检测中 / ok 正常 / bad 异常）
const checks = ref([
  { name: '指南针', icon: '\u{1F9ED}', state: 'idle' },
  { name: '重力感应', icon: '\u{1F4F1}', state: 'idle' },
  { name: 'GPS', icon: '\u{1F4CD}', state: 'idle' },
  { name: '触摸屏', icon: '\u{1F447}', state: 'idle' },
  { name: '屏幕色彩', icon: '\u{1F3A8}', state: 'idle' },
  { name: 'WIFI', icon: '\u{1F4F6}', state: 'idle' },
  { name: '蓝牙', icon: '\u{1F4F7}', state: 'idle' },
  { name: '扬声器', icon: '\u{1F50A}', state: 'idle' },
  { name: '麦克风', icon: '\u{1F3A4}', state: 'idle' },
  { name: '主摄像头', icon: '\u{1F4F7}', state: 'idle' },
  { name: '前置摄像头', icon: '\u{1F464}', state: 'idle' },
  { name: '闪光灯', icon: '\u{26A1}', state: 'idle' }
])

const statusText = (s) => {
  const map = { idle: '待检测', checking: '检测中', ok: '正常', bad: '异常' }
  return map[s] || '待检测'
}

let timers = []
const runCheck = () => {
  timers.forEach(clearTimeout)
  timers = []
  checks.value.forEach(c => (c.state = 'idle'))
  // 演示结果：随机 1-2 项异常
  const badIdx = new Set()
  while (badIdx.size < 2) badIdx.add(Math.floor(Math.random() * checks.value.length))
  checks.value.forEach((c, i) => {
    timers.push(setTimeout(() => {
      c.state = 'checking'
      timers.push(setTimeout(() => { c.state = badIdx.has(i) ? 'bad' : 'ok' }, 500))
    }, i * 500))
  })
  timers.push(setTimeout(() => {
    uni.showToast({ title: '检测完成', icon: 'success' })
  }, checks.value.length * 500 + 600))
}
</script>

<style scoped>
.page { padding: 24rpx 24rpx 40rpx; background: #F5F5F3; min-height: 100vh; }

/* ---- Hero ---- */
.hero { position: relative; overflow: hidden; border-radius: 24rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); padding: 48rpx 32rpx; display: flex; flex-direction: column; align-items: center; box-shadow: 0 10rpx 28rpx rgba(11, 174, 126, 0.28); }
.hero-deco { position: absolute; border-radius: 999rpx; background: rgba(255, 255, 255, 0.12); }
.hd-1 { width: 220rpx; height: 220rpx; top: -80rpx; right: -60rpx; }
.hd-2 { width: 120rpx; height: 120rpx; bottom: -40rpx; left: -30rpx; }
.hd-3 { width: 60rpx; height: 60rpx; top: 40rpx; left: 40rpx; }

.brand-avatar { width: 112rpx; height: 112rpx; border-radius: 999rpx; background: #fff; color: #0BAE7E; font-size: 52rpx; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.15); }
.brand-name { color: rgba(255, 255, 255, 0.85); font-size: 24rpx; margin-top: 20rpx; }
.model-name { color: #fff; font-size: 40rpx; font-weight: 700; margin-top: 6rpx; text-align: center; }
.os-line { color: rgba(255, 255, 255, 0.8); font-size: 24rpx; margin-top: 10rpx; }

/* ---- 卡片通用 ---- */
.card { background: #fff; border-radius: 20rpx; padding: 28rpx; margin-top: 24rpx; box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05); }
.card-title { font-size: 30rpx; font-weight: 700; color: #2C2C2A; margin-bottom: 16rpx; padding-left: 16rpx; border-left: 6rpx solid #0BAE7E; line-height: 1.2; }

/* ---- 设备信息 ---- */
.info-row { display: flex; justify-content: space-between; align-items: center; padding: 20rpx 4rpx; border-bottom: 1rpx solid #F0EFEC; }
.info-row:last-child { border-bottom: none; }
.info-label { color: #8A8A8A; font-size: 26rpx; }
.info-value { color: #2C2C2A; font-size: 26rpx; font-weight: 500; max-width: 440rpx; text-align: right; }
.info-value.dim { color: #B0B0B0; font-weight: 400; }

/* ---- 检测项 ---- */
.item { display: flex; justify-content: space-between; align-items: center; padding: 24rpx 4rpx; border-bottom: 1rpx solid #F0EFEC; }
.item:last-child { border-bottom: none; }
.item-left { display: flex; align-items: center; }
.item-icon { font-size: 36rpx; margin-right: 20rpx; width: 48rpx; text-align: center; line-height: 1; }
.item-name { font-size: 28rpx; color: #2C2C2A; }
.item-status { font-size: 26rpx; }
.item-status.idle { color: #B0B0B0; }
.item-status.checking { color: #0BAE7E; }
.item-status.ok { color: #0BAE7E; font-weight: 600; }
.item-status.bad { color: #D9534F; font-weight: 600; }

/* ---- 按钮 ---- */
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; font-size: 30rpx; font-weight: 600; height: 100rpx; line-height: 100rpx; }
.submit::after { border: none; }
.footer-tip { text-align: center; color: #B0B0B0; font-size: 22rpx; margin-top: 24rpx; }
</style>
