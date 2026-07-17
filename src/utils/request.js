// 统一请求封装（uni.request 跨端；MVP 仅微信，逻辑等价 wx.request）
import { API_BASE_URL } from './config'

let isRefreshing = false
let refreshQueue = []

const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token') || ''
    uni.request({
      url: `${API_BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 401) {
          return refreshAndRetry(options, resolve, reject)
        }
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          reject({ code: res.statusCode, message: (res.data && res.data.msg) || '请求失败' })
        }
      },
      fail: (err) => {
        reject({ code: -1, message: '网络错误', detail: err })
      }
    })
  })
}

// 401：重新静默登录后重试一次（MVP 简化，不实现 refresh_token 轮换）
const refreshAndRetry = (options, resolve, reject) => {
  if (isRefreshing) {
    refreshQueue.push({ options, resolve, reject })
    return
  }
  isRefreshing = true
  silentLogin().then(() => {
    isRefreshing = false
    refreshQueue.forEach(item => request(item.options).then(item.resolve).catch(item.reject))
    refreshQueue = []
    request(options).then(resolve).catch(reject)
  }).catch(err => {
    isRefreshing = false
    uni.showToast({ title: '登录失效，请重试', icon: 'none' })
    reject(err)
  })
}

// 静默登录：wx.login → 后端换 token（与 store/user.js 中逻辑一致，供重试使用，避免循环依赖）
const silentLogin = () => {
  return new Promise((resolve, reject) => {
    uni.login({
      success: async (loginRes) => {
        try {
          const res = await uni.request({
            url: `${API_BASE_URL}/auth/login`,
            method: 'POST',
            data: { code: loginRes.code, inviter: uni.getStorageSync('inviteCode') || '' },
            header: { 'Content-Type': 'application/json' }
          })
          if (res.statusCode >= 200 && res.statusCode < 300 && res.data && res.data.code === 0) {
            uni.setStorageSync('token', res.data.data.access_token)
            uni.setStorageSync('userInfo', res.data.data.user)
            resolve(res.data.data.user)
          } else {
            reject(res.data)
          }
        } catch (e) { reject(e) }
      },
      fail: reject
    })
  })
}

export default request
