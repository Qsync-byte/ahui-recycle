<template>
  <view class="page">
    <view class="topbar"><text class="back" @tap="back">‹ 返回</text><text class="title">考试练习</text></view>

    <view class="progress">练习进度（演示）：{{ answered }}/{{ list.length }}</view>

    <view class="q" v-for="(q, i) in list" :key="i">
      <text class="q-title">{{ i+1 }}. {{ q.title }}</text>
      <view class="opt" v-for="(o, j) in q.options" :key="j" :class="{ picked: pick[i]===j }" @tap="pickOne(i, j)">
        <text class="opt-text">{{ o }}</text>
      </view>
    </view>

    <button class="submit" @tap="submit">提交练习（演示）</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const back = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.switchTab({ url: '/pages/home/home' })
}

// 静态写死（USE_MOCK=true，不调接口）
const list = ref([
  { title: '回收前必须做的是？', options: ['先付费鉴定', '免费估价', '直接寄出'], },
  { title: '到账前是否需要垫付费用？', options: ['需要', '不需要', '看情况'] },
  { title: '以下哪项能抬高回收价？', options: ['隐瞒维修史', '如实描述成色', '拆机自修'] }
])
const pick = ref({})
const answered = ref(0)

const pickOne = (i, j) => {
  pick.value[i] = j
  answered.value = Object.keys(pick.value).length
}

const submit = () => {
  if (answered.value < list.value.length) return uni.showToast({ title: '请完成全部题目', icon: 'none' })
  uni.showToast({ title: '提交成功（演示）', icon: 'success' })
}
</script>

<style scoped>
.page { padding: 0 24rpx 24rpx; }
.topbar { display: flex; align-items: center; height: 88rpx; }
.back { color: #0BAE7E; font-size: 28rpx; }
.title { flex: 1; text-align: center; font-size: 30rpx; font-weight: 600; margin-right: 56rpx; }

.progress { margin-top: 16rpx; font-size: 24rpx; color: #5F5E5A; text-align: center; }

.q { background: #fff; border-radius: 12rpx; padding: 24rpx; margin-top: 16rpx; }
.q-title { display: block; font-size: 28rpx; color: #2C2C2A; margin-bottom: 16rpx; }
.opt { border: 1rpx solid #e3e1d8; border-radius: 12rpx; padding: 20rpx; margin-bottom: 12rpx; }
.opt.picked { border-color: #0BAE7E; background: #EAF8F2; }
.opt-text { font-size: 26rpx; color: #2C2C2A; }

.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }
</style>
