<template>
  <view class="list">
    <view class="order" v-for="(o, i) in orders" :key="i" @tap="goDetail(o.order_no)">
      <view class="ph ph-img">图</view>
      <view class="order-body">
        <text class="order-name">{{ o.product_name }}</text>
        <text class="order-time">{{ o.created_at }}</text>
      </view>
      <view class="order-right">
        <text class="order-status" :class="'st-'+o.status">{{ statusText(o.status) }}</text>
        <text class="order-price">¥ {{ o.amount }}</text>
      </view>
    </view>
    <view class="empty" v-if="!orders.length">暂无订单</view>
    <tab-bar />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const statusMap = ['待受理', '已报价', '待寄出', '运输中', '验机中', '已完成', '已取消']
const statusText = (s) => statusMap[s] || '未知'

// 静态写死（USE_MOCK=true，不调接口）
const orders = ref([
  { order_no: 'MOCK-20260716-001', product_name: 'iPhone 15 Pro Max 256G', amount: '7890', status: 2, created_at: '2026-07-16 09:30' },
  { order_no: 'MOCK-20260715-018', product_name: '华为 Mate 60 Pro 512G', amount: '5610', status: 4, created_at: '2026-07-15 18:12' },
  { order_no: 'MOCK-20260714-007', product_name: '小米 14 Ultra 16+1T', amount: '4980', status: 5, created_at: '2026-07-14 21:05' },
  { order_no: 'MOCK-20260712-022', product_name: 'iPad Air 5 64G', amount: '2780', status: 6, created_at: '2026-07-12 10:48' }
])

const goDetail = (orderNo) => uni.navigateTo({ url: `/pages/order/detail?id=${orderNo}` })

onShow(() => uni.hideTabBar({ animation: false }))
</script>

<style scoped>
.list { padding: 24rpx; background: #FFFFFF; }
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }

.order { background: #fff; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; display: flex; align-items: center; gap: 16rpx; }
.order-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.order-name { color: #2C2C2A; font-size: 28rpx; }
.order-time { color: #8a8a8a; font-size: 22rpx; margin-top: 6rpx; }
.order-right { display: flex; flex-direction: column; align-items: flex-end; }
.order-status { font-size: 24rpx; }
.order-price { color: #0BAE7E; font-weight: 600; margin-top: 6rpx; }

.st-0 { color: #8a8a8a; }
.st-1, .st-2, .st-3, .st-4 { color: #0BAE7E; }
.st-5 { color: #185FA5; }
.st-6 { color: #D9534F; }

.empty { text-align: center; color: #888780; padding: 80rpx 0; }
</style>
