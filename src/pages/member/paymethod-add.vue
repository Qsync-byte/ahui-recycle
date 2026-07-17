<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">新增收款方式</text></view>

    <view class="form">
      <view class="field">
        <text class="label">账户类型</text>
        <radio-group @change="onType">
          <label class="radio"><radio value="wechat" :checked="type==='wechat'" color="#0BAE7E" /> 微信</label>
          <label class="radio"><radio value="alipay" :checked="type==='alipay'" color="#0BAE7E" /> 支付宝</label>
        </radio-group>
      </view>
      <view class="field">
        <text class="label">收款账号</text>
        <input class="input" v-model="account" placeholder="请输入微信 / 支付宝账号" />
      </view>
      <view class="field">
        <text class="label">真实姓名</text>
        <input class="input" v-model="realname" placeholder="用于到账核对" />
      </view>
      <button class="submit" @tap="save">保存</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}

const type = ref('wechat')
const account = ref('')
const realname = ref('')
const onType = (e) => { type.value = e.detail.value }

// 静态写死（USE_MOCK=true，不调接口）
const save = () => {
  if (!account.value || !realname.value) return uni.showToast({ title: '请填写完整', icon: 'none' })
  uni.showToast({ title: '已保存（演示）', icon: 'success' })
  setTimeout(() => uni.navigateBack(), 800)
}
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.form { margin-top: 24rpx; }
.field { margin-top: 24rpx; }
.label { display: block; font-size: 26rpx; color: #5F5E5A; margin-bottom: 8rpx; }
.radio { margin-right: 32rpx; font-size: 28rpx; }
.input { background: #fff; border-radius: 12rpx; padding: 20rpx; font-size: 28rpx; width: 100%; box-sizing: border-box; }
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 40rpx; }
</style>
