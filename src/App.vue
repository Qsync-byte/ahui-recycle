<script>
import { onLaunch } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'
import { USE_MOCK } from '@/utils/config'

export default {
  onLaunch() {
    // 启动即静默登录（拿 token，不弹窗），为后续接口与分享埋点做准备
    // 静态出图模式下跳过，避免任何网络请求
    if (USE_MOCK) return
    const userStore = useUserStore()
    userStore.silentLogin()

    // 微信隐私合规：实际业务在点击隐私按钮时调用 wx.requirePrivacyAuthorize
    // #ifdef MP-WEIXIN
    if (typeof wx !== 'undefined' && wx.getPrivacySetting) {
      wx.getPrivacySetting({
        success: (res) => {
          if (res.needAuthorization) {
            // 进入「我的」页或首次弹窗时引导用户授权（隐私协议组件）
            console.log('[privacy] need authorize:', res.privacyContractName)
          }
        }
      })
    }
    // #endif
  }
}
</script>

<style>
page {
  background-color: #F1EFE8;
  font-size: 28rpx;
  color: #2C2C2A;
}
/* 通用图片/Logo 占位（所有静态页复用） */
.ph { background: repeating-linear-gradient(45deg, #ededed, #ededed 10rpx, #f6f6f6 10rpx, #f6f6f6 20rpx); border: 1rpx dashed #cfcfcf; display: flex; align-items: center; justify-content: center; color: #9a9a9a; font-size: 22rpx; box-sizing: border-box; }
.ph-img { width: 96rpx; height: 96rpx; border-radius: 12rpx; flex-shrink: 0; }
.ph-banner { width: 160rpx; height: 120rpx; border-radius: 12rpx; flex-shrink: 0; }
.ph-logo { width: 120rpx; height: 120rpx; border-radius: 24rpx; flex-shrink: 0; }
.ph-avatar { width: 120rpx; height: 120rpx; border-radius: 999rpx; flex-shrink: 0; }
.ph-card { width: 100%; height: 300rpx; border-radius: 16rpx; }
.ph-wide { width: 100%; height: 200rpx; border-radius: 16rpx; }
</style>
