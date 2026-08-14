<template>
  <view class="detail" v-if="order">
    <view class="card">
      <text class="line">订单号：{{ order.order_no }}</text>
      <text class="line">型号：{{ order.product_name }}</text>
      <text class="line">状态：{{ statusLabel(order.status) }}</text>
      <text class="line">机器数量：{{ order.qty }}台</text>
      <text class="line">价格：¥ {{ order.amount }}</text>
      <text class="line">下单时间：{{ order.created_at }}</text>
      <text class="line">回收方式：{{ order.recycle_type }}</text>
      <text class="line">地址：{{ order.address }}</text>
    </view>

    <!-- 已发货时回传物流（静态：仅 toast，不调接口） -->
    <view class="actions" v-if="order.status === 'shipped'">
      <input class="input" v-model="logisticsNo" placeholder="填写物流单号" />
      <button class="btn" @tap="submitLogistics">回传物流</button>
    </view>

    <!-- 已取消 / 申请退货 提示 -->
    <view class="hint" v-if="order.status === 'cancelled'">该订单已取消</view>
    <view class="hint" v-else-if="order.status === 'returning'">退货处理中，请留意平台通知</view>

    <!-- 流程步骤 -->
    <view class="steps" v-else>
      <view class="step" v-for="(s, i) in steps" :key="i" :class="{ done: i <= currentStep }">
        <view class="dot"></view>
        <text class="step-text">{{ s }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 与 list.vue 对齐的状态体系
const statusLabels = {
  shipped: '已发货',
  pending_qc: '待质检',
  qc_done: '已质检',
  completed: '已成交',
  cancelled: '已取消',
  returning: '申请退货'
}
const statusLabel = (s) => statusLabels[s] || '未知'

const steps = ['提交订单', '已发货', '待质检', '已质检', '已成交']
const statusOrder = ['shipped', 'pending_qc', 'qc_done', 'completed']

// 静态写死（USE_MOCK=true，不调接口，忽略路由 id）
const order = ref({
  order_no: '202607091030157842',
  product_name: 'iPhone 15 Pro Max 256G 原色钛金属',
  status: 'shipped',
  qty: 2,
  amount: '8900.00',
  created_at: '2026-07-09 10:30:15',
  recycle_type: '邮寄回收',
  address: '广东省深圳市南山区科技园 xx 路 1 号（示例地址）'
})
const logisticsNo = ref('')

// 已发货=1 → 已完成2个节点（提交订单+已发货）
const currentStep = computed(() => statusOrder.indexOf(order.value.status))

const submitLogistics = () => {
  if (!logisticsNo.value) return uni.showToast({ title: '请填写单号', icon: 'none' })
  // 静态出图：不请求后端，仅提示
  uni.showToast({ title: '已提交', icon: 'success' })
}
</script>

<style scoped>
.detail { padding: 24rpx; background: #F5F5F3; min-height: 100vh; }
.card { background: #fff; border-radius: 12rpx; padding: 24rpx; }
.line { display: block; padding: 10rpx 0; color: #2C2C2A; font-size: 28rpx; }

.actions { margin-top: 24rpx; background: #fff; border-radius: 12rpx; padding: 24rpx; }
.input { background: #F5F5F3; border-radius: 12rpx; padding: 20rpx; font-size: 28rpx; }
.btn { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 16rpx; }

.hint { margin-top: 24rpx; background: #fff; border-radius: 12rpx; padding: 32rpx 24rpx; color: #D9534F; font-size: 28rpx; text-align: center; }

.steps { margin-top: 40rpx; background: #fff; border-radius: 12rpx; padding: 32rpx 24rpx; }
.step { display: flex; align-items: center; gap: 16rpx; padding: 12rpx 0; }
.dot { width: 20rpx; height: 20rpx; border-radius: 999rpx; background: #d8d8d8; flex-shrink: 0; }
.step-text { font-size: 26rpx; color: #8a8a8a; }
.step.done .dot { background: #0BAE7E; }
.step.done .step-text { color: #2C2C2A; }
</style>
