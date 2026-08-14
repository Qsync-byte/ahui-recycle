<template>
  <view class="page">

    <!-- Hero -->
    <view class="hero">
      <view class="hero-deco hd-1"></view>
      <view class="hero-deco hd-2"></view>
      <view class="hero-deco hd-3"></view>
      <text class="hero-title">免费估价</text>
      <text class="hero-sub">填信息 · 智能评估 · 高价回收</text>
      <view class="steps">
        <view class="step" v-for="(s, i) in steps" :key="i">
          <view class="step-dot"><text>{{ i + 1 }}</text></view>
          <text class="step-name">{{ s }}</text>
        </view>
      </view>
    </view>

    <!-- 表单 -->
    <view class="card form-card">
      <view class="card-title">填写设备信息</view>
      <view class="field">
        <text class="label">品牌</text>
        <input class="input" v-model="form.brand" placeholder="如 iPhone / 华为 / 小米" />
      </view>
      <view class="field">
        <text class="label">型号</text>
        <input class="input" v-model="form.model" placeholder="如 15 Pro Max / Mate 60" />
      </view>
      <view class="field">
        <text class="label">成色</text>
        <picker :range="conditions" @change="onCondChange">
          <view class="picker" :class="{ placeholder: !form.condition }">
            <text>{{ form.condition || '请选择成色' }}</text>
            <text class="picker-arrow">›</text>
          </view>
        </picker>
      </view>
      <button class="submit" @tap="submit">立即估价</button>
    </view>

    <!-- 估价结果 -->
    <view class="result" v-if="resulted">
      <view class="result-tag">估价完成</view>
      <text class="result-title">预估回收价（参考）</text>
      <view class="result-price-row">
        <text class="result-cny">¥</text>
        <text class="result-price">{{ result.price }}</text>
      </view>
      <text class="result-hint">最终价格以验机检测结果为准</text>
      <button class="result-cta" @tap="goOrder">一键下单</button>
    </view>

    <!-- 估价工具 -->
    <view class="card tools-card">
      <view class="card-title">估价工具</view>
      <view class="tool" v-for="(t, i) in tools" :key="i" @tap="goTool(t.url)">
        <view class="tool-icon"><text>{{ t.icon }}</text></view>
        <text class="tool-name">{{ t.name }}</text>
        <text class="arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const steps = ['填信息', '智能评估', '高价回收']
const conditions = ['充新', '靓机', '小花', '大花', '外碎', '内碎']
const form = ref({ brand: '', model: '', condition: '' })

// 静态写死评估结果（USE_MOCK=true，不调接口）
const result = ref({ price: '3200' })
const resulted = ref(false)

const onCondChange = (e) => { form.value.condition = conditions[e.detail.value] }

const submit = () => {
  if (!form.value.brand || !form.value.model || !form.value.condition) {
    return uni.showToast({ title: '请填完品牌/型号/成色', icon: 'none' })
  }
  result.value = { price: '3200' }
  resulted.value = true
  uni.showToast({ title: '估价完成', icon: 'none' })
}

const goOrder = () => uni.navigateTo({ url: '/pages/order/create' })

// 估价工具（USE_MOCK=true，静态入口）
const tools = [
  { name: '手机检测', icon: '📱', url: '/pages/query/phone-check' },
  { name: '芯片查询', icon: '🔬', url: '/pages/query/chip-query' },
  { name: '评估', icon: '📊', url: '/pages/query/evaluation' }
]
const goTool = (url) => uni.navigateTo({ url })
</script>

<style scoped>
.page { padding: 24rpx 24rpx 40rpx; background: #F5F5F3; min-height: 100vh; }

/* ---- Hero ---- */
.hero { position: relative; overflow: hidden; border-radius: 24rpx; background: linear-gradient(135deg, #0BAE7E, #088e66); padding: 44rpx 32rpx 40rpx; box-shadow: 0 10rpx 28rpx rgba(11, 174, 126, 0.28); }
.hero-deco { position: absolute; border-radius: 999rpx; background: rgba(255, 255, 255, 0.12); }
.hd-1 { width: 220rpx; height: 220rpx; top: -80rpx; right: -60rpx; }
.hd-2 { width: 120rpx; height: 120rpx; bottom: -50rpx; left: -30rpx; }
.hd-3 { width: 56rpx; height: 56rpx; top: 48rpx; left: 56rpx; }

.hero-title { color: #fff; font-size: 44rpx; font-weight: 700; text-align: center; display: block; }
.hero-sub { color: rgba(255, 255, 255, 0.85); font-size: 24rpx; text-align: center; display: block; margin-top: 10rpx; }

.steps { display: flex; justify-content: center; margin-top: 32rpx; }
.step { display: flex; align-items: center; margin-right: 36rpx; }
.step:last-child { margin-right: 0; }
.step-dot { width: 44rpx; height: 44rpx; border-radius: 999rpx; background: #fff; color: #0BAE7E; font-size: 24rpx; font-weight: 700; display: flex; align-items: center; justify-content: center; margin-right: 10rpx; box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.12); }
.step-name { color: #fff; font-size: 24rpx; }

/* ---- 卡片通用 ---- */
.card { background: #fff; border-radius: 20rpx; padding: 28rpx; box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05); }
.form-card { margin-top: 24rpx; }
.card-title { font-size: 30rpx; font-weight: 700; color: #2C2C2A; margin-bottom: 24rpx; padding-left: 16rpx; border-left: 6rpx solid #0BAE7E; line-height: 1.2; }

/* ---- 表单 ---- */
.field { margin-bottom: 24rpx; }
.field:last-child { margin-bottom: 0; }
.label { display: block; font-size: 26rpx; color: #5F5E5A; margin-bottom: 12rpx; }
.input, .picker { background: #F5F5F3; border-radius: 14rpx; padding: 22rpx 24rpx; font-size: 28rpx; color: #2C2C2A; }
.picker { display: flex; justify-content: space-between; align-items: center; }
.picker.placeholder { color: #B0B0B0; }
.picker-arrow { color: #B0B0B0; font-size: 36rpx; line-height: 1; }
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; font-size: 30rpx; font-weight: 600; height: 100rpx; line-height: 100rpx; }
.submit::after { border: none; }

/* ---- 结果 ---- */
.result { margin-top: 24rpx; background: #fff; border-radius: 20rpx; padding: 40rpx 28rpx; text-align: center; box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05); }
.result-tag { display: inline-block; background: #EAF8F2; color: #0BAE7E; font-size: 22rpx; padding: 6rpx 20rpx; border-radius: 999rpx; margin-bottom: 20rpx; }
.result-title { display: block; color: #8A8A8A; font-size: 26rpx; }
.result-price-row { display: flex; align-items: baseline; justify-content: center; margin-top: 8rpx; }
.result-cny { font-size: 36rpx; font-weight: 700; color: #0BAE7E; margin-right: 6rpx; }
.result-price { font-size: 76rpx; font-weight: 700; color: #0BAE7E; line-height: 1.1; }
.result-hint { display: block; font-size: 22rpx; color: #B0B0B0; margin-top: 8rpx; }
.result-cta { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 28rpx; font-size: 30rpx; font-weight: 600; height: 96rpx; line-height: 96rpx; }
.result-cta::after { border: none; }

/* ---- 工具 ---- */
.tools-card { margin-top: 24rpx; }
.tool { display: flex; align-items: center; background: #fff; border-radius: 14rpx; padding: 20rpx 8rpx; margin-bottom: 4rpx; }
.tool-icon { width: 76rpx; height: 76rpx; border-radius: 20rpx; background: #EAF8F2; display: flex; align-items: center; justify-content: center; font-size: 40rpx; margin-right: 20rpx; flex-shrink: 0; }
.tool-name { flex: 1; font-size: 28rpx; color: #2C2C2A; }
.arrow { color: #C0C0BE; font-size: 40rpx; margin-left: 16rpx; }
</style>
