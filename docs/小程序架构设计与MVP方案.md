# 阿辉数码回收 · 微信小程序架构设计与 MVP 方案

> 目标：**快速上线 + 获得用户**
> 技术栈：**uni-app (Vue3 + Vite) + uni-ui 组件库**
> 工程目录：`D:/WorkSpace/Applet/ahui-recycle`
> 后端：已规划的 ThinkPHP8 + MySQL（33 页方案）
> 文档日期：2026-07-16

---

## 一、整体技术架构（分包 + 微信能力 + 后端）

小程序采用「主包 + 子包」结构，主包承载高频核心闭环，子包按需加载低频功能。
整体链路：

- **前端**（uni-app 编译为微信小程序）：页面渲染、微信能力调用、本地状态与持久化
- **微信能力层**：登录 `wx.login`、微信支付、订阅消息、分享（会话/朋友圈）、隐私合规、内容安全
- **后端**（ThinkPHP8 + MySQL）：业务接口、用户体系、订单、估价、佣金、内容
- **域名与合规**：所有 API 走 HTTPS + 微信后台 request 域名白名单；类目资质 + 隐私指引

---

## 二、分包策略（33 页 → 主包 + 5 子包）

分包是「快速上线」的硬约束——主包必须压到 **1.5MB 内**（2MB 上限留缓冲），否则启动慢、审核风险高。低频页放子包，按需加载。

| 包 | 页面 | 说明 |
|----|------|------|
| **主包** | home（报价聚合）、quotation（全新/二手/涨跌）、order（下单/订单/详情）、mine（我的/设置/反馈）+ 公共组件/utils/store | tabBar 4 项 + 复用资源，启动即载 |
| 子包A query | 免费查询、芯片查询、评估、手机检测页 | 估价转化漏斗 |
| 子包B product | 品牌、产品列表、搜索、详情 | 商品浏览 |
| 子包C member+wallet | 开通会员、我的钱包、提现记录、收款方式、新增收款 | 资金闭环 |
| 子包D agent | 区域代理、邀请好友 | 增长裂变 |
| 子包E help | 帮助中心、疑问指导、透明修宝典、考试练习 | 内容/培训，**可后置** |

> 配合 `preloadRule`：home 进入后预载 quotation/product 子包，体验无缝。

---

## 三、获客增长闭环（最关心的「获得用户」）

闭环分三层：

1. **获客入口层**：社交分享、海报裂变、公众号菜单、微信广告直跳
2. **核心转化层**：免费估价 → 一键下单 → 钱包提现 → 会员复购
3. **留存召回层**：订阅消息（订单状态/报价涨跌/提现到账/会员到期）、邀请码绑定上下级、代理分佣

---

## 四、获客 6 条路径

1. **社交分享**：每个报价/商品页 `onShareAppMessage` 带邀请码 path；`onShareTimeline` 直发朋友圈。
2. **海报裂变**：邀请好友页用 canvas 生成带码海报，保存相册 → 社群/朋友圈传播，扫码即绑定上下级。
3. **订阅消息召回**（成本最低、触达最高）：用户授权后，订单状态变更、报价涨跌、提现到账、会员到期——主动推。
4. **代理分佣闭环**：邀请码绑定 `parent_id`；代理海报落地小程序；分佣实时进钱包——把用户变成推广员。
5. **公众号联动**：菜单/图文嵌入小程序卡片，服务通知导流。
6. **微信广告投放**：朋友圈/公众号广告直跳，**落地页用「免费估价结果」**（转化最高）。

---

## 五、上线合规红线（数码回收是重点审查类目）

- **类目资质**：需选「二手/废旧物资回收」类目，通常要《再生资源回收经营者备案登记证明》+ 营业执照经营范围含「再生资源回收/二手电子产品」。**这是能否过审的第一关，务必提前准备**。
- **隐私合规**：微信强制隐私协议弹窗（`wx.requirePrivacyAuthorize` / `getPrivacySetting`）+ 后台配置《隐私保护指引》。
- **内容安全**：反馈图片、宝典评论等 UGC 走 `msgSecCheck` / `imgSecCheck`。
- **支付**：微信支付需**企业主体商户号**；「企业付款到零钱」需商户平台单独开通。

---

## 六、快速上线路线（MVP 优先）

- **阶段0 资质并行**：营业执照经营范围、类目资质、微信商户号、域名 HTTPS+备案、服务器
- **阶段1 MVP 核心闭环**（最快上线获客）：登录 → 首页报价 → 免费估价 → 一键下单 → 我的订单 → 我的
- **阶段2 增长闭环**：邀请好友/海报、订阅消息、代理入驻
- **阶段3 资金/会员**：钱包提现、会员权益
- **阶段4 内容/培训**：帮助、宝典、考试（运营沉淀，可后置）

---

## 七、uni-app 版 MVP 架构（按决策收敛）

技术栈改 uni-app 后，分包概念不变，只是配置写在 `pages.json` 的 `subPackages` 里。MVP 阶段页面少，全放主包稳在 1.5MB 内；后续阶段按模块加子包。

### 7.1 工程结构

```
ahui-recycle/
├─ package.json            # 依赖与脚本
├─ vite.config.js         # Vite 配置 + @/ → src 别名
├─ project.config.json    # 微信开发者工具项目配置
├─ src/
│  ├─ pages.json          # 全局配置 + tabBar + subPackages 分包 + preloadRule
│  ├─ manifest.json       # 小程序 AppID（占位）、各端配置
│  ├─ sitemap.json        # 微信搜索索引配置
│  ├─ App.vue             # 启动登录 + 隐私
│  ├─ main.js             # Pinia 挂载
│  ├─ uni.scss            # 全局样式变量
│  ├─ utils/
│  │  ├─ config.js       # 占位常量（API_BASE_URL / AppID / 订阅模板ID）
│  │  └─ request.js      # 统一请求封装（uni.request + 401 重试）
│  ├─ store/
│  │  └─ user.js         # Pinia 用户态 + 手动持久化 + 静默登录 + 邀请码
│  ├─ components/         # 公共组件
│  └─ pages/              # 主包（MVP 核心闭环）
│     ├─ home/            # 首页报价聚合 → /quotation/home
│     ├─ quotation/       # 全新/二手/涨跌 → /quotation/newest|used|trend
│     ├─ free-query/      # 免费估价 → /valuation/free-query（核心转化入口）
│     ├─ order/           # create / list / detail
│     └─ mine/            # mine / settings / feedback
└─ subPackages/           # 后续阶段按需加载（配置在 pages.json）
   ├─ query/              # chip-query/assess/detect（阶段2 估价进阶）
   ├─ product/            # brand/list/search/detail（阶段2）
   ├─ member-wallet/      # 阶段3
   ├─ agent/              # 阶段2 增长
   └─ help/               # 阶段4 内容/培训
```

### 7.2 MVP 接口映射（直接复用现有后端方案）

| 能力 | 接口 | 说明 |
|------|------|------|
| 登录 | `POST /auth/login` | wx.login code → openid → JWT |
| 首页 | `GET /quotation/home` | 报价聚合 |
| 报价 | `GET /quotation/{newest,used,trend}` | 全新/二手/涨跌 |
| 估价 | `POST /valuation/free-query` | 免费估价结果页 |
| 订单 | `POST /order/create`、`GET /order/{list,detail}`、`POST /order/cancel` | 一键下单 |
| 我的 | `GET /user/info`、`PUT /user/profile`、`POST /feedback/submit` | 用户态/反馈 |

### 7.3 pages.json 分包配置（示例）

```json
{
  "pages": [
    "pages/home/home", "pages/quotation/quotation",
    "pages/free-query/free-query",
    "pages/order/create", "pages/order/list", "pages/order/detail",
    "pages/mine/mine", "pages/mine/settings", "pages/mine/feedback"
  ],
  "subPackages": [
    { "root": "subPackages/query",  "pages": ["chip-query","assess","detect"] },
    { "root": "subPackages/product","pages": ["brand","list","search","detail"] },
    { "root": "subPackages/agent",  "pages": ["region","invite"] }
  ],
  "preloadRule": {
    "pages/home/home": { "network": "all", "packages": ["subPackages/query"] }
  },
  "tabBar": { "list": [ { "pagePath": "pages/home/home", "text": "首页" }, ... ] }
}
```

### 7.4 获客在 MVP 就埋（几乎零成本）

- `onShareAppMessage` 在 home/quotation/order 带 `?inviter=<我的邀请码>`，新用户扫码自动绑定上级
- 下单后 `wx.requestSubscribeMessage` 申请「订单状态」模板，高触达召回
- 邀请码从登录态读取，`mine` 页展示并可复制

### 7.5 上线检查清单（资质最优先）

1. ⚠️ 《再生资源回收经营者备案登记证明》+ 营业执照经营范围含「再生资源回收/二手电子产品」——数码回收是重点审查类目，没它过不了审
2. 微信后台配置 `request/uploadFile/downloadFile` 域名白名单（HTTPS）
3. `manifest.json` 填小程序 AppID、开 ES6 转码
4. 隐私弹窗（`wx.requirePrivacyAuthorize`）+ 后台《隐私保护指引》
5. `sitemap.json` 配索引（搜一搜入口）
6. 真机预览 → 上传 → 提交审核（类目一定选对）

---

## 八、脚手架已落地（交付物清单）

工程已生成于 `D:/WorkSpace/Applet/ahui-recycle`，共 20 个文件，JSON 配置全部校验通过。

**配置层**
- `package.json`、`vite.config.js`（含 `@/`→`src` 别名）
- `src/pages.json`（9 页 + tabBar 4 项 + easycom 自动引入 uni-ui）
- `src/manifest.json`（AppID 占位）、`project.config.json`、`sitemap.json`、`.gitignore`

**核心层**
- `src/utils/config.js`（占位常量）
- `src/utils/request.js`（uni.request 封装 + 401 静默登录重试）
- `src/store/user.js`（Pinia + 手动持久化 + 静默登录 + 邀请码捕获）
- `src/App.vue`（启动登录 + 隐私 `getPrivacySetting`）、`src/main.js`、`src/uni.scss`

**MVP 9 页**
- `home`（报价聚合 + 骨架屏 + 下拉刷新 + 分享）
- `quotation`（全新/二手/涨跌 tab）
- `free-query`（估价表单）
- `order`（create/list/detail）
- `mine`（mine/settings/feedback）

---

## 九、怎么跑起来

```bash
cd D:/WorkSpace/Applet/ahui-recycle
npm install
npm run dev:mp-weixin
# 微信开发者工具「导入项目」打开生成的 dist/dev/mp-weixin
```

---

## 十、待填的占位项（5 个）

1. `src/utils/config.js` → `API_BASE_URL`（需 HTTPS + 微信后台 request 域名白名单）
2. `src/manifest.json` / `project.config.json` → `appid`（wx 开头）
3. `src/utils/config.js` → `SUBSCRIBE_TEMPLATE_IDS`（订阅消息模板 ID）
4. tabBar 图标 `.png`（目前只有文字 tab，补图标更原生）
5. `src/pages/mine/mine.vue` 引用的 `/static/default-avatar.png`（放一张默认头像）

---

## 十一、下一步建议

填完占位 → 后端联调（已有 ThinkPHP8 接口）→ **阶段2 增长**（邀请海报 canvas、订阅消息、代理入驻）→ **阶段3 钱包/会员** → **阶段4 内容/培训**。

提醒：数码回收是重点审查类目，**《再生资源回收经营者备案登记证明》+ 营业执照经营范围**要尽早准备，这是过审第一关。
