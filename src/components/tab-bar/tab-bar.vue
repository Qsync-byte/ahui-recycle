<template>
  <view class="tabbar-wrapper">
    <!-- 占位：撑开文档流，防止内容被 fixed tabBar 遮住 -->
    <view class="tabbar-placeholder" />
    <!-- fixed 底部导航 -->
    <view class="custom-tabbar">
      <view
        v-for="(item, index) in list"
        :key="index"
        class="tabbar-item"
        hover-class="tabbar-item-hover"
        @tap="onTap(item, index)"
      >
        <image class="tabbar-icon" :src="currentIndex === index ? item.selectedIconPath : item.iconPath" mode="aspectFit" />
        <text class="tabbar-text" :class="{ active: currentIndex === index }">{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import homeIcon from '@/static/tabbar/home.png'
import homeActiveIcon from '@/static/tabbar/home-active.png'
import quotationIcon from '@/static/tabbar/quotation.png'
import quotationActiveIcon from '@/static/tabbar/quotation-active.png'
import orderIcon from '@/static/tabbar/order.png'
import orderActiveIcon from '@/static/tabbar/order-active.png'
import mineIcon from '@/static/tabbar/mine.png'
import mineActiveIcon from '@/static/tabbar/mine-active.png'

const list = [
  { text: '首页', pagePath: '/pages/home/home', iconPath: homeIcon, selectedIconPath: homeActiveIcon },
  { text: '报价', pagePath: '/pages/quotation/quotation', iconPath: quotationIcon, selectedIconPath: quotationActiveIcon },
  { text: '订单', pagePath: '/pages/order/list', iconPath: orderIcon, selectedIconPath: orderActiveIcon },
  { text: '我的', pagePath: '/pages/mine/mine', iconPath: mineIcon, selectedIconPath: mineActiveIcon }
]

const currentIndex = ref(0)

onMounted(() => {
  const pages = getCurrentPages()
  const route = '/' + (pages[pages.length - 1]?.route || '')
  const idx = list.findIndex(item => item.pagePath === route)
  if (idx >= 0) currentIndex.value = idx
})

const onTap = (item, index) => {
  if (index === currentIndex.value) return
  uni.switchTab({ url: item.pagePath })
}
</script>

<style scoped>
/* 占位：高度 = tabBar 内容高 + 安全区 */
.tabbar-placeholder {
  width: 100%;
  height: calc(112rpx + env(safe-area-inset-bottom));
}

/* fixed 底部导航 */
.custom-tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  display: flex;
  align-items: stretch;
  height: calc(112rpx + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background: #FFFFFF;
  border-top: 1rpx solid #ECECEC;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.tabbar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.tabbar-item-hover {
  opacity: 0.7;
}

.tabbar-icon {
  width: 52rpx;
  height: 52rpx;
  margin-bottom: 6rpx;
}

.tabbar-text {
  font-size: 24rpx;
  color: #888780;
  line-height: 1.2;
}

.tabbar-text.active {
  color: #00D08F;
  font-weight: 600;
}
</style>
