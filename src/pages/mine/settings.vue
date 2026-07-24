<template>
  <view class="settings">
    <view class="item" @tap="clearCache"><text>清除缓存</text><text class="arrow">›</text></view>
    <view class="item" @tap="about"><text>关于阿辉数码回收</text><text class="arrow">›</text></view>
    <button class="logout" @tap="logout" v-if="userStore.token">退出登录</button>
  </view>
</template>

<script setup>
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

const clearCache = () => {
  uni.showModal({
    title: '提示', content: '确定清除本地缓存？', success: (r) => {
      if (r.confirm) { uni.clearStorageSync(); uni.showToast({ title: '已清除' }) }
    }
  })
}
const about = () => uni.showModal({ title: '阿辉数码回收', content: '高价回收二手数码，免费估价，上门回收。' })
const logout = () => { userStore.logout(); uni.showToast({ title: '已退出' }) }
</script>

<style scoped>
.settings { padding: 24rpx; background: #FFFFFF; }
.item { background: #fff; border-radius: 12rpx; padding: 28rpx 24rpx; margin-bottom: 12rpx; display: flex; justify-content: space-between; }
.arrow { color: #aaa; }
.logout { background: #fff; color: #A32D2D; border-radius: 12rpx; margin-top: 24rpx; }
</style>
