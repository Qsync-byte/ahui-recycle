<template>
  <view class="mine">
    <!-- 个人资料：头像占位 + 写死昵称/邀请码 -->
    <view class="profile">
      <view class="ph ph-avatar">头像占位</view>
      <text class="nickname">{{ nickname }}</text>
      <text class="invite">邀请码：{{ inviteCode }}</text>
    </view>

    <view class="menu">
      <view class="menu-item" @tap="goUrl('/pages/member/wallet')"><text>我的钱包</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goUrl('/pages/member/invite')"><text>邀请好友</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goUrl('/pages/member/membership')"><text>开通会员</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goUrl('/pages/help/help')"><text>帮助中心</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goUrl('/pages/agent/agent')"><text>区域代理</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="goUrl('/pages/member/brand')"><text>品牌</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="go('settings')"><text>设置</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="go('feedback')"><text>意见反馈</text><text class="arrow">›</text></view>
      <view class="menu-item" @tap="copyInvite"><text>复制邀请码（邀好友得佣金）</text><text class="arrow">›</text></view>
    </view>

    <view class="tip">邀请好友回收成功，可得现金佣金</view>
    <tab-bar />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'

// 静态写死（USE_MOCK=true，无登录态）
const nickname = ref('阿辉用户')
const inviteCode = ref('AH2026X8')

const go = (page) => uni.navigateTo({ url: `/pages/mine/${page}` })
const goUrl = (url) => uni.navigateTo({ url })
const copyInvite = () => {
  if (!inviteCode.value) return uni.showToast({ title: '暂无可复制邀请码', icon: 'none' })
  uni.setClipboardData({ data: inviteCode.value })
}

onShow(() => uni.hideTabBar({ animation: false }))
</script>

<style scoped>
.mine { padding: 24rpx; background: #FFFFFF; }
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; }
.ph-avatar { width: 120rpx; height: 120rpx; border-radius: 999rpx; }

.profile { background: linear-gradient(135deg, #0BAE7E, #088e66); border-radius: 16rpx; padding: 40rpx; color: #fff; display: flex; flex-direction: column; align-items: center; }
.nickname { font-size: 32rpx; font-weight: 600; margin-top: 16rpx; }
.invite { font-size: 24rpx; opacity: 0.9; margin-top: 8rpx; }

.menu { margin-top: 32rpx; background: #fff; border-radius: 12rpx; overflow: hidden; }
.menu-item { display: flex; justify-content: space-between; padding: 28rpx 24rpx; border-bottom: 1rpx solid #eee; }
.arrow { color: #aaa; }

.tip { text-align: center; color: #9a9a9a; font-size: 22rpx; margin-top: 32rpx; }
</style>
