<template>
  <view class="free-query">
    <!-- 手机检测/芯片查询 配图占位 -->
    <view class="banner">
      <view class="ph ph-banner">手机检测 · 芯片查询 配图占位</view>
      <view class="banner-text">
        <text class="banner-title">三步免费估价</text>
        <text class="banner-sub">填信息 → 智能评估 → 高价回收</text>
      </view>
    </view>

    <view class="form">
      <view class="field">
        <text class="label">品牌</text>
        <input class="input" v-model="form.brand" placeholder="如 iPhone / 华为" />
      </view>
      <view class="field">
        <text class="label">型号</text>
        <input class="input" v-model="form.model" placeholder="如 15 Pro Max" />
      </view>
      <view class="field">
        <text class="label">成色</text>
        <picker :range="conditions" @change="onCondChange">
          <view class="picker">{{ form.condition || '请选择' }}</view>
        </picker>
      </view>
      <button class="submit" @tap="submit">立即估价</button>
    </view>

    <!-- 写死预估结果（USE_MOCK=true，不调接口） -->
    <view class="result">
      <text class="result-title">预估回收价（参考）</text>
      <text class="result-price">¥ {{ result.price }}</text>
      <text class="result-hint">最终价格以验机检测结果为准</text>
      <button class="result-cta" @tap="goOrder">一键下单</button>
    </view>

    <!-- 估价工具（静态入口） -->
    <view class="tools">
      <view class="tools-title">估价工具</view>
      <view class="tool" v-for="(t, i) in tools" :key="i" @tap="goTool(t.url)">
        <view class="ph ph-img">图</view>
        <text class="tool-name">{{ t.name }}</text>
        <text class="arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const conditions = ['充新', '靓机', '小花', '大花', '外碎', '内碎']
const form = ref({ brand: '', model: '', condition: '' })

// 静态写死评估结果（USE_MOCK=true，不调接口）
const result = ref({ price: '3200' })

const onCondChange = (e) => { form.value.condition = conditions[e.detail.value] }

const submit = () => {
  if (!form.value.brand || !form.value.model || !form.value.condition) {
    return uni.showToast({ title: '请填完品牌/型号/成色', icon: 'none' })
  }
  // 静态出图：不请求后端，直接展示写死的预估参考价
  result.value = { price: '3200' }
  uni.showToast({ title: '估价完成', icon: 'none' })
}

const goOrder = () => uni.navigateTo({ url: '/pages/order/create' })

// 估价工具（USE_MOCK=true，静态入口）
const tools = [
  { name: '手机检测', url: '/pages/query/phone-check' },
  { name: '芯片查询', url: '/pages/query/chip-query' },
  { name: '评估', url: '/pages/query/evaluation' }
]
const goTool = (url) => uni.navigateTo({ url })
</script>

<style scoped>
.free-query { padding: 24rpx; background: #FFFFFF; }
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-banner { width: 160rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }

.banner { background: #EAF8F2; border-radius: 16rpx; padding: 24rpx; display: flex; align-items: center; gap: 16rpx; }
.banner-text { display: flex; flex-direction: column; }
.banner-title { font-size: 30rpx; font-weight: 600; color: #04342C; }
.banner-sub { font-size: 24rpx; color: #4a7c6c; margin-top: 8rpx; }

.field { margin-top: 24rpx; }
.label { display: block; font-size: 26rpx; color: #5F5E5A; margin-bottom: 8rpx; }
.input, .picker { background: #fff; border-radius: 12rpx; padding: 20rpx; font-size: 28rpx; }
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }

.result { margin-top: 40rpx; background: #EAF8F2; border-radius: 16rpx; padding: 40rpx; text-align: center; }
.result-title { display: block; color: #085041; font-size: 26rpx; }
.result-price { display: block; font-size: 64rpx; font-weight: 700; color: #0BAE7E; margin: 12rpx 0; }
.result-hint { display: block; font-size: 22rpx; color: #4a7c6c; }
.result-cta { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 24rpx; }

.tools { margin-top: 40rpx; }
.tools-title { font-size: 26rpx; color: #5F5E5A; margin-bottom: 16rpx; }
.tool { display: flex; align-items: center; gap: 16rpx; background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.tool-name { flex: 1; font-size: 28rpx; color: #2C2C2A; }
.arrow { color: #aaa; font-size: 36rpx; }
</style>
