<template>
  <view class="create">
    <!-- 商品摘要（写死，USE_MOCK=true 不调接口） -->
    <view class="card">
      <view class="ph ph-img">图</view>
      <view class="card-body">
        <text class="line-name">{{ productName }}</text>
        <text class="line-price">预估回收价：¥ {{ price }}</text>
      </view>
    </view>

    <view class="field">
      <text class="label">回收方式</text>
      <radio-group @change="onTypeChange">
        <label class="radio"><radio value="1" :checked="recycleType === '1'" color="#0BAE7E" /> 全新</label>
        <label class="radio"><radio value="2" :checked="recycleType === '2'" color="#0BAE7E" /> 二手</label>
      </radio-group>
    </view>

    <view class="field">
      <text class="label">寄送地址</text>
      <textarea class="textarea" v-model="address" placeholder="请输入收货地址（用于上门/到付寄送）" />
    </view>

    <button class="submit" @tap="submit">提交订单</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 静态写死（USE_MOCK=true，不调接口）
const productName = ref('iPhone 15 Pro Max 256G 原色钛金属')
const price = ref('7890')
const recycleType = ref('1')
const address = ref('')
const submitting = ref(false)

const onTypeChange = (e) => { recycleType.value = e.detail.value }

const submit = () => {
  if (!address.value) return uni.showToast({ title: '请填写寄送地址', icon: 'none' })
  // 静态出图：不请求后端，直接提示成功并跳详情
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    uni.showToast({ title: '下单成功', icon: 'success' })
    setTimeout(() => uni.redirectTo({ url: '/pages/order/detail?id=MOCK-20260716-001' }), 800)
  }, 400)
}
</script>

<style scoped>
.create { padding: 24rpx; background: #FFFFFF; }
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-img { width: 120rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }

.card { background: #fff; border-radius: 12rpx; padding: 24rpx; display: flex; align-items: center; gap: 20rpx; }
.card-body { display: flex; flex-direction: column; }
.line-name { color: #2C2C2A; font-size: 28rpx; font-weight: 500; }
.line-price { color: #0BAE7E; font-weight: 600; margin-top: 12rpx; }

.field { margin-top: 24rpx; }
.label { display: block; font-size: 26rpx; color: #5F5E5A; margin-bottom: 8rpx; }
.radio { margin-right: 24rpx; font-size: 28rpx; }
.textarea { background: #fff; border-radius: 12rpx; padding: 20rpx; width: 100%; height: 160rpx; font-size: 28rpx; box-sizing: border-box; }
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }
</style>
