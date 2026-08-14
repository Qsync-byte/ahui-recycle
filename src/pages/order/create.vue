<template>
  <view class="page">

    <!-- 商品摘要（写死，USE_MOCK=true 不调接口） -->
    <view class="card product-card">
      <view class="ph ph-img">图</view>
      <view class="card-body">
        <text class="line-name">{{ productName }}</text>
        <text class="line-price">预估回收价：¥{{ price }}</text>
      </view>
    </view>

    <!-- 回收方式 -->
    <view class="card">
      <view class="card-head"><text class="card-title">回收方式</text></view>
      <radio-group class="type-group" @change="onTypeChange">
        <label class="radio"><radio value="1" :checked="recycleType === '1'" color="#0BAE7E" /><text class="radio-text">全新</text></label>
        <label class="radio"><radio value="2" :checked="recycleType === '2'" color="#0BAE7E" /><text class="radio-text">二手</text></label>
      </radio-group>
    </view>

    <!-- 数量 + 预估金额 -->
    <view class="card">
      <view class="row">
        <text class="row-label">下单数量（台）</text>
        <view class="stepper">
          <view class="step-btn" :class="{ disabled: qty <= 1 }" @tap="changeQty(-1)">−</view>
          <text class="step-num">{{ qty }}</text>
          <view class="step-btn" @tap="changeQty(1)">+</view>
        </view>
      </view>
      <view class="row">
        <text class="row-label">预估金额（元）</text>
        <text class="amount">¥{{ estimate }}</text>
      </view>
      <text class="amount-tip">最终成交价以质检金额为准</text>
    </view>

    <!-- 发货方式 -->
    <view class="card">
      <view class="card-head"><text class="card-title">发货方式</text></view>
      <radio-group class="type-group" @change="onShipChange">
        <label class="radio"><radio value="express" :checked="shipType === 'express'" color="#0BAE7E" /><text class="radio-text">物流发货</text></label>
        <label class="radio"><radio value="pickup" :checked="shipType === 'pickup'" color="#0BAE7E" /><text class="radio-text">送货上门</text></label>
      </radio-group>
      <view class="subsidy">
        <text class="subsidy-text">新用户首次下单享运费补贴（仅手机，金额600元以上）</text>
      </view>
    </view>

    <!-- 收货信息 -->
    <view class="card">
      <view class="card-head head-between">
        <text class="card-title">收货信息</text>
        <text class="link" @tap="changeAddress">更换地址</text>
      </view>
      <view class="info-row">
        <text class="info-key">收件人：</text>
        <text class="info-val">阿辉</text>
        <text class="copy" @tap="copyContact">复制</text>
      </view>
      <view class="info-row">
        <text class="info-key">联系电话：</text>
        <text class="info-val">16777377772</text>
      </view>
      <view class="info-row addr-row">
        <text class="info-key">收货地址：</text>
        <text class="info-val">广东省深圳市福田区国企大厦B座永辉楼27楼F号</text>
      </view>
    </view>

    <!-- 快递单号 -->
    <view class="card">
      <view class="card-head head-between">
        <text class="card-title">快递单号<text class="required">（必填）</text></text>
        <view class="scan-btn" @tap="scanCode">
          <view class="scan-icon"></view>
          <text class="scan-text">扫码</text>
        </view>
      </view>
      <input class="input" v-model="trackingNo" placeholder="如已发货 请填写快递单号（后续可修改）" />
      <view class="add-tracking" @tap="addTracking">添加多个快递单号 ›</view>
    </view>

    <!-- 备注 -->
    <view class="card">
      <view class="card-head"><text class="card-title">备注</text></view>
      <textarea class="textarea" v-model="remark" placeholder="请输入您要备注的信息" />
    </view>

    <!-- 补充说明 -->
    <view class="card notice-card">
      <view class="card-head"><text class="card-title">补充说明</text></view>
      <view class="notice" v-for="(n, i) in notices" :key="i">
        <view class="notice-no">{{ i + 1 }}</view>
        <text class="notice-text">{{ n }}</text>
      </view>
    </view>

    <button class="submit" :disabled="submitting" @tap="submit">立即下单</button>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 静态写死（USE_MOCK=true，不调接口）
const productName = ref('iPhone 15 Pro Max 256G 原色钛金属')
const price = ref('7890')
const recycleType = ref('1')
const shipType = ref('express')
const qty = ref(1)
const trackingNo = ref('')
const remark = ref('')
const submitting = ref(false)

const estimate = computed(() => (Number(price.value) * qty.value).toFixed(2))

const notices = ref([
  '回收业务范围不包含炸弹机、卡贴机、有锁机、ID机、盗抢机!',
  '邮费自理，到付拒收，新用户首单包邮包退（限手机类金额600元以上），邮费补贴将在质检后返还。',
  '达到标准、照单全收、货到公司、当天质检、当天回款!',
  '快递发货请输入快递单号，物流发货用户请在包裹内留下您的联系方式以便联系。',
  '有发炸弹机器到本平台的，若要退回需本人带身份证到本公司领取。'
])

const onTypeChange = (e) => { recycleType.value = e.detail.value }
const onShipChange = (e) => { shipType.value = e.detail.value }
const changeQty = (d) => { qty.value = Math.max(1, qty.value + d) }
const copyContact = () => uni.setClipboardData({ data: '16777377772' })
const changeAddress = () => uni.showToast({ title: '地址选择（演示）', icon: 'none' })
const addTracking = () => uni.showToast({ title: '添加多个单号（演示）', icon: 'none' })

const scanCode = () => {
  // 静态出图：真机可扫码，模拟器降级为提示
  uni.scanCode({
    success: (res) => { trackingNo.value = res.result },
    fail: () => uni.showToast({ title: '扫码（演示）', icon: 'none' })
  })
}

const submit = () => {
  if (shipType.value === 'express' && !trackingNo.value) return uni.showToast({ title: '请填写快递单号', icon: 'none' })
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
.page { padding: 24rpx 24rpx 48rpx; background: #F5F5F3; min-height: 100vh; }

.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-img { width: 120rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }

/* ---- 卡片通用 ---- */
.card { background: #fff; border-radius: 16rpx; padding: 24rpx; margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04); }
.card-head { margin-bottom: 20rpx; }
.head-between { display: flex; justify-content: space-between; align-items: center; }
.card-title { font-size: 28rpx; font-weight: 600; color: #2C2C2A; }
.required { color: #D9534F; font-size: 22rpx; margin-left: 4rpx; }
.link { font-size: 24rpx; color: #0BAE7E; }

/* ---- 商品摘要 ---- */
.product-card { display: flex; align-items: center; margin-top: 0; }
.card-body { display: flex; flex-direction: column; margin-left: 20rpx; }
.line-name { color: #2C2C2A; font-size: 28rpx; font-weight: 500; }
.line-price { color: #0BAE7E; font-weight: 600; margin-top: 12rpx; }

/* ---- 单选行 ---- */
.type-group { display: flex; }
.radio { display: flex; align-items: center; margin-right: 48rpx; }
.radio-text { font-size: 28rpx; color: #2C2C2A; margin-left: 8rpx; }

/* ---- 数量 & 预估金额 ---- */
.row { display: flex; justify-content: space-between; align-items: center; padding: 8rpx 0; }
.row-label { font-size: 26rpx; color: #5F5E5A; }
.amount { font-size: 32rpx; font-weight: 700; color: #0BAE7E; }
.amount-tip { display: block; margin-top: 8rpx; font-size: 22rpx; color: #B0AFA9; }

.stepper { display: flex; align-items: center; }
.step-btn { width: 56rpx; height: 56rpx; border-radius: 12rpx; background: #EAF8F2; color: #0BAE7E; font-size: 32rpx; line-height: 56rpx; text-align: center; }
.step-btn.disabled { background: #F0F0EE; color: #B0AFA9; }
.step-num { min-width: 72rpx; text-align: center; font-size: 30rpx; font-weight: 600; color: #2C2C2A; }

/* ---- 运费补贴提示 ---- */
.subsidy { margin-top: 20rpx; background: #EAF8F2; border-radius: 12rpx; padding: 16rpx 20rpx; }
.subsidy-text { font-size: 22rpx; color: #0BAE7E; line-height: 1.5; }

/* ---- 收货信息 ---- */
.info-row { display: flex; align-items: flex-start; padding: 10rpx 0; }
.info-key { font-size: 26rpx; color: #5F5E5A; flex-shrink: 0; }
.info-val { font-size: 26rpx; color: #2C2C2A; flex: 1; }
.addr-row .info-val { line-height: 1.5; }
.copy { flex-shrink: 0; background: #EAF8F2; color: #0BAE7E; font-size: 22rpx; padding: 6rpx 24rpx; border-radius: 999rpx; margin-left: 16rpx; }

/* ---- 快递单号 ---- */
.scan-btn { display: flex; align-items: center; }
.scan-icon { position: relative; width: 34rpx; height: 34rpx; margin-right: 10rpx; }
.scan-icon::before { content: ''; position: absolute; left: 0; top: 0; width: 100%; height: 100%; border: 3rpx solid #0BAE7E; border-radius: 6rpx; box-sizing: border-box; }
.scan-icon::after { content: ''; position: absolute; left: 8rpx; top: 50%; width: 18rpx; height: 3rpx; background: #0BAE7E; transform: translateY(-50%); }
.scan-text { font-size: 24rpx; color: #0BAE7E; }

.input { background: #F5F5F3; border-radius: 12rpx; padding: 20rpx; font-size: 26rpx; }
.add-tracking { margin-top: 16rpx; font-size: 24rpx; color: #0BAE7E; }

/* ---- 备注 ---- */
.textarea { background: #F5F5F3; border-radius: 12rpx; padding: 20rpx; width: 100%; height: 160rpx; font-size: 26rpx; box-sizing: border-box; }

/* ---- 补充说明 ---- */
.notice-card { background: #FBF7EE; }
.notice { display: flex; align-items: flex-start; padding: 8rpx 0; }
.notice-no { flex-shrink: 0; width: 36rpx; height: 36rpx; border-radius: 50%; background: #F5A623; color: #fff; font-size: 22rpx; display: flex; align-items: center; justify-content: center; margin-right: 16rpx; margin-top: 4rpx; }
.notice-text { flex: 1; font-size: 24rpx; color: #6B6A66; line-height: 1.6; }

/* ---- 提交 ---- */
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 16rpx; font-size: 30rpx; }
.submit[disabled] { opacity: 0.6; }
</style>
