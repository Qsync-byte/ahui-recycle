<template>
  <view class="page">
    <!-- 顶部 Tab 切换 -->
    <view class="tabbar">
      <scroll-view scroll-x class="tabbar-scroll" :show-scrollbar="false">
        <view class="tabbar-inner">
          <view
            v-for="t in tabs"
            :key="t.key"
            class="tab"
            :class="{ active: activeTab === t.key }"
            @tap="switchTab(t.key)"
          >
            <text class="tab-text">{{ t.label }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 订单列表 -->
    <view class="order-list">
      <view class="order-card" v-for="o in filteredOrders" :key="o.order_no">
        <!-- 顶部：订单号 + 状态 -->
        <view class="card-top">
          <text class="card-no">订单号：{{ o.order_no }}</text>
          <text class="card-status" :class="'st-' + o.status">{{ statusLabel(o.status) }}</text>
        </view>

        <!-- 信息行 -->
        <view class="card-row">
          <text class="row-label">机器数量</text>
          <text class="row-value">{{ o.qty }}台</text>
        </view>
        <view class="card-row">
          <text class="row-label">价格</text>
          <text class="row-value price">¥{{ o.amount }}</text>
        </view>
        <view class="card-row">
          <text class="row-label">下单时间</text>
          <text class="row-value">{{ o.created_at }}</text>
        </view>

        <!-- 回收方式标签 -->
        <view class="card-tag">
          <text class="tag-text">{{ o.recycle_type }}</text>
        </view>

        <!-- 底部按钮 -->
        <view class="card-bottom">
          <view class="btn-detail" @tap="goDetail(o.order_no)">查看详情</view>
        </view>
      </view>

      <view class="empty" v-if="!filteredOrders.length">暂无订单</view>
    </view>

    <tab-bar />
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'shipped', label: '已发货' },
  { key: 'pending_qc', label: '待质检' },
  { key: 'qc_done', label: '已质检' },
  { key: 'completed', label: '已成交' },
  { key: 'cancelled', label: '已取消' },
  { key: 'returning', label: '申请退货' }
]

const statusLabels = {
  shipped: '已发货',
  pending_qc: '待质检',
  qc_done: '已质检',
  completed: '已成交',
  cancelled: '已取消',
  returning: '申请退货'
}
const statusLabel = (s) => statusLabels[s] || '未知'

const activeTab = ref('all')
const switchTab = (key) => { activeTab.value = key }

// 静态写死（USE_MOCK=true，不调接口）
const allOrders = ref([
  { order_no: '202607082046365319', status: 'cancelled', qty: 1, amount: '1.00', created_at: '2026-07-08 20:46:36', recycle_type: '邮寄回收' },
  { order_no: '202607091030157842', status: 'shipped', qty: 2, amount: '8900.00', created_at: '2026-07-09 10:30:15', recycle_type: '邮寄回收' },
  { order_no: '202607101430226590', status: 'pending_qc', qty: 1, amount: '3200.00', created_at: '2026-07-10 14:30:22', recycle_type: '邮寄回收' },
  { order_no: '202607111612348761', status: 'qc_done', qty: 3, amount: '15600.00', created_at: '2026-07-11 16:12:34', recycle_type: '邮寄回收' },
  { order_no: '202607120905551234', status: 'completed', qty: 1, amount: '4500.00', created_at: '2026-07-12 09:05:55', recycle_type: '邮寄回收' },
  { order_no: '202607131822443890', status: 'returning', qty: 2, amount: '7800.00', created_at: '2026-07-13 18:22:44', recycle_type: '邮寄回收' },
  { order_no: '202607140935562013', status: 'shipped', qty: 1, amount: '2100.00', created_at: '2026-07-14 09:35:56', recycle_type: '邮寄回收' },
  { order_no: '202607142011337845', status: 'pending_qc', qty: 1, amount: '5600.00', created_at: '2026-07-14 20:11:33', recycle_type: '邮寄回收' }
])

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return allOrders.value
  return allOrders.value.filter(o => o.status === activeTab.value)
})

const goDetail = (orderNo) => uni.navigateTo({ url: `/pages/order/detail?id=${orderNo}` })

onShow(() => uni.hideTabBar({ animation: false }))
</script>

<style scoped>
.page { min-height: 100vh; background: #F5F5F3; }

/* ---- Tab 切换栏 ---- */
.tabbar { position: sticky; top: 0; z-index: 10; background: #FFFFFF; border-bottom: 1rpx solid #F0EFEC; }
.tabbar-scroll { white-space: nowrap; }
.tabbar-inner { display: inline-flex; align-items: center; padding: 20rpx 16rpx; }
.tab { padding: 16rpx 34rpx; border-radius: 999rpx; margin-right: 16rpx; transition: all 0.2s; }
.tab-text { font-size: 28rpx; color: #8a8a8a; line-height: 1; transition: color 0.2s; }
.tab.active { background: linear-gradient(135deg, #0BAE7E, #088e66); box-shadow: 0 4rpx 14rpx rgba(11, 174, 126, 0.3); }
.tab.active .tab-text { color: #FFFFFF; font-weight: 600; }

/* ---- 订单列表 ---- */
.order-list { padding: 20rpx 24rpx 40rpx; }

/* ---- 订单卡片 ---- */
.order-card { background: #FFFFFF; border-radius: 16rpx; padding: 28rpx 24rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04); }

.card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.card-no { font-size: 26rpx; color: #2C2C2A; font-weight: 600; }
.card-status { font-size: 24rpx; font-weight: 500; }

/* 状态颜色 */
.st-shipped { color: #2E8BDF; }
.st-pending_qc { color: #F5A623; }
.st-qc_done { color: #0BAE7E; }
.st-completed { color: #185FA5; }
.st-cancelled { color: #999999; }
.st-returning { color: #E86F3D; }

/* ---- 信息行 ---- */
.card-row { display: flex; justify-content: space-between; align-items: center; padding: 8rpx 0; }
.row-label { font-size: 26rpx; color: #8a8a8a; }
.row-value { font-size: 26rpx; color: #2C2C2A; }
.row-value.price { color: #0BAE7E; font-weight: 600; font-size: 30rpx; }

/* ---- 回收方式标签 ---- */
.card-tag { margin-top: 16rpx; display: inline-block; }
.card-tag .tag-text { display: inline-block; font-size: 22rpx; color: #0BAE7E; background: rgba(11,174,126,0.08); border-radius: 6rpx; padding: 6rpx 16rpx; }

/* ---- 底部按钮 ---- */
.card-bottom { display: flex; justify-content: flex-end; margin-top: 24rpx; padding-top: 20rpx; border-top: 1rpx solid #F0F0F0; }
.btn-detail { font-size: 26rpx; color: #0BAE7E; border: 2rpx solid #0BAE7E; border-radius: 999rpx; padding: 12rpx 40rpx; line-height: 1.2; }

.empty { text-align: center; color: #888780; padding: 80rpx 0; }
</style>
