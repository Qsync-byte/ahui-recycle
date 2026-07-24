<template>
  <view class="detail" v-if="order">
    <view class="card">
      <text class="line">订单号：{{ order.order_no }}</text>
      <text class="line">型号：{{ order.product_name }}</text>
      <text class="line">状态：{{ statusText(order.status) }}</text>
      <text class="line">金额：¥ {{ order.amount }}</text>
      <text class="line">地址：{{ order.address }}</text>
    </view>

    <!-- 待寄出时回传物流（静态：仅 toast，不调接口） -->
    <view class="actions" v-if="order.status === 2">
      <input class="input" v-model="logisticsNo" placeholder="填写物流单号" />
      <button class="btn" @tap="submitLogistics">回传物流</button>
    </view>

    <!-- 流程步骤（写死展示） -->
    <view class="steps">
      <view class="step" v-for="(s, i) in steps" :key="i" :class="{ done: i <= order.status }">
        <view class="dot"></view>
        <text class="step-text">{{ s }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const statusMap = ['待受理', '已报价', '待寄出', '运输中', '验机中', '已完成', '已取消']
const statusText = (s) => statusMap[s] || '未知'
const steps = ['提交订单', '已报价', '待寄出', '运输中', '验机中', '已完成']

// 静态写死（USE_MOCK=true，不调接口，忽略路由 id）
const order = ref({
  order_no: 'MOCK-20260716-001',
  product_name: 'iPhone 15 Pro Max 256G 原色钛金属',
  status: 2,
  amount: '7890',
  address: '广东省深圳市南山区科技园 xx 路 1 号（示例地址）'
})
const logisticsNo = ref('')

const submitLogistics = () => {
  if (!logisticsNo.value) return uni.showToast({ title: '请填写单号', icon: 'none' })
  // 静态出图：不请求后端，仅提示
  uni.showToast({ title: '已提交', icon: 'success' })
}
</script>

<style scoped>
.detail { padding: 24rpx; background: #FFFFFF; }
.card { background: #fff; border-radius: 12rpx; padding: 24rpx; }
.line { display: block; padding: 10rpx 0; color: #2C2C2A; font-size: 28rpx; }

.actions { margin-top: 24rpx; }
.input { background: #fff; border-radius: 12rpx; padding: 20rpx; font-size: 28rpx; }
.btn { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 16rpx; }

.steps { margin-top: 40rpx; background: #fff; border-radius: 12rpx; padding: 32rpx 24rpx; }
.step { display: flex; align-items: center; gap: 16rpx; padding: 12rpx 0; }
.dot { width: 20rpx; height: 20rpx; border-radius: 999rpx; background: #d8d8d8; flex-shrink: 0; }
.step-text { font-size: 26rpx; color: #8a8a8a; }
.step.done .dot { background: #0BAE7E; }
.step.done .step-text { color: #2C2C2A; }
</style>
