import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const patchProjectConfig = () => ({
  name: 'patch-project-config',
  buildEnd() {
    if (process.env.UNI_PLATFORM !== 'mp-weixin') return
    const dirs = [
      path.resolve(__dirname, 'dist/dev/mp-weixin'),
      path.resolve(__dirname, 'dist/build/mp-weixin')
    ]
    dirs.forEach(dir => {
      const file = path.join(dir, 'project.config.json')
      if (!fs.existsSync(file)) return
      try {
        const cfg = JSON.parse(fs.readFileSync(file, 'utf8'))
        if (!cfg.lazyCodeLoading) {
          cfg.lazyCodeLoading = 'requiredComponents'
          fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n')
        }
      } catch (e) {
        // ignore
      }
    })
  }
})

export default defineConfig({
  plugins: [uni(), patchProjectConfig()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
