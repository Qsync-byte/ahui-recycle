<template>
  <view class="feedback">
    <textarea class="textarea" v-model="content" placeholder="请描述你遇到的问题或建议" />
    <view class="upload">
      <view class="img" v-for="(img, i) in images" :key="i">
        <image :src="img" mode="aspectFill" class="img-preview" @tap="removeImg(i)" />
      </view>
      <view class="img add" @tap="chooseImg" v-if="images.length < 3">＋</view>
    </view>
    <input class="contact" v-model="contact" placeholder="联系方式（选填）" />
    <button class="submit" @tap="submit">提交反馈</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const content = ref('')
const contact = ref('')
const images = ref([])

const chooseImg = () => {
  // 本地选图预览（不触发网络），真实上传待后端 /feedback/submit 配合
  uni.chooseMedia({
    count: 3 - images.value.length,
    mediaType: ['image'],
    success: (res) => { res.tempFiles.forEach(f => images.value.push(f.tempFilePath)) }
  })
}
const removeImg = (i) => images.value.splice(i, 1)

const submit = () => {
  if (!content.value) return uni.showToast({ title: '请填写反馈内容', icon: 'none' })
  // 静态出图：不请求后端，仅提示成功
  uni.showToast({ title: '已提交，谢谢', icon: 'success' })
  setTimeout(() => uni.navigateBack(), 800)
}
</script>

<style scoped>
.feedback { padding: 24rpx; background: #FFFFFF; }
.textarea { background: #fff; border-radius: 12rpx; padding: 20rpx; width: 100%; height: 240rpx; font-size: 28rpx; box-sizing: border-box; }
.upload { display: flex; gap: 16rpx; margin-top: 24rpx; }
.img { width: 160rpx; height: 160rpx; }
.img-preview { width: 100%; height: 100%; border-radius: 12rpx; }
.add { background: #eee; border-radius: 12rpx; display: flex; align-items: center; justify-content: center; font-size: 60rpx; color: #888780; }
.contact { background: #fff; border-radius: 12rpx; padding: 20rpx; margin-top: 24rpx; font-size: 28rpx; width: 100%; box-sizing: border-box; }
.submit { background: #0BAE7E; color: #fff; border-radius: 999rpx; margin-top: 32rpx; }
</style>
