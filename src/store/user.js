import { defineStore } from 'pinia'
import { ref } from 'vue'
import request from '@/utils/request'

export const useUserStore = defineStore('user', () => {
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref(uni.getStorageSync('userInfo') || null)
  const inviteCode = ref(uni.getStorageSync('inviteCode') || '')

  // 从启动/分享参数提取邀请人并落地（分享 path 带 ?inviter=xxx）
  const captureInviter = () => {
    const launch = (uni.getLaunchOptionsSync && uni.getLaunchOptionsSync()) || {}
    const inviter = (launch.query && launch.query.inviter) || ''
    if (inviter) {
      inviteCode.value = inviter
      uni.setStorageSync('inviteCode', inviter)
    }
    return inviter
  }

  // 静默登录：不弹窗，拿 token + 用户态，绑定邀请关系
  const silentLogin = async () => {
    if (token.value) return userInfo.value
    captureInviter()
    try {
      const { code } = await uni.login()
      const res = await request({
        url: '/auth/login',
        method: 'POST',
        data: { code, inviter: inviteCode.value }
      })
      if (res && res.code === 0) {
        token.value = res.data.access_token
        userInfo.value = res.data.user
        uni.setStorageSync('token', res.data.access_token)
        uni.setStorageSync('userInfo', res.data.user)
        return res.data.user
      }
      return null
    } catch (e) {
      console.error('[user] silentLogin failed', e)
      return null
    }
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
  }

  return { token, userInfo, inviteCode, captureInviter, silentLogin, logout }
})
