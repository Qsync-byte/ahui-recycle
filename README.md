# 阿辉数码回收 · 微信小程序

数码 3C 回收交易小程序的**前端工程**，覆盖「报价浏览 → 免费估价 → 一键下单 → 订单管理 → 钱包/邀请裂变」的完整业务闭环界面。

> 当前状态：前端 MVP，`src/utils/config.js` 中 `USE_MOCK = true`，页面数据为本地模拟，尚未接入真实后端接口。

## 界面预览

| 首页 · 报价聚合 | 回收报价 · 涨跌榜单 | 免费估价 |
|---|---|---|
| ![首页](screenshots/home.png) | ![报价](screenshots/quotation.png) | ![免费估价](screenshots/free-quote.png) |

| 手机检测 | 产品列表 | 一键下单 |
|---|---|---|
| ![手机检测](screenshots/phone-check.png) | ![产品列表](screenshots/product-list.png) | ![一键下单](screenshots/quick-order.png) |

| 我的订单 | 邀请好友 | 个人中心 |
|---|---|---|
| ![订单](screenshots/order.png) | ![邀请好友](screenshots/invite.png) | ![我的](screenshots/mine.png) |

## 功能模块

- **报价中心**：首页多区块报价流，全新 / 二手回收价、涨跌榜单
- **估价查询**：免费估价、芯片型号查询、在线评估、手机自检指导
- **商品下单**：品牌 → 型号列表 → 搜索 → 一键回收下单 → 订单管理
- **钱包资金**：余额、提现记录、收款方式管理
- **会员体系**：会员等级与权益、开通付费
- **分销增长**：区域代理、邀请好友分佣
- **帮助中心**：回收答疑、透明修宝典、考试练习、意见反馈

## 技术栈

| 项 | 说明 |
|---|---|
| 框架 | uni-app 3（Vue 3 组合式 API）+ Vite 5 |
| 组件库 | uni-ui 1.5 |
| 状态管理 | Pinia |
| 样式 | SCSS |
| 目标平台 | 微信小程序（另配置了 H5 / App 编译脚本） |
| 请求封装 | `uni.request` 统一封装，Bearer Token，401 静默重登重试 |

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 编译微信小程序（产物在 dist/dev/mp-weixin）
npm run dev:mp-weixin

# 3. 用微信开发者工具导入 dist/dev/mp-weixin 目录预览
```

发布构建：`npm run build:mp-weixin`。

## 目录结构

```
src/
├── pages/            # 页面（home / quotation / query / order / member / mine / agent / help）
├── components/       # 自定义组件（tab-bar 等）
├── static/           # 静态资源（logo、tabBar 图标、banner）
├── store/            # Pinia 状态
├── utils/            # config（API 地址 / Mock 开关）与 request 封装
├── pages.json        # 路由与 tabBar 配置
├── manifest.json     # 应用与小程序配置
└── App.vue / main.js # 入口
docs/                 # 架构设计与开发方案文档
screenshots/          # 界面预览图
```

## 文档

- [小程序架构设计与 MVP 方案](docs/小程序架构设计与MVP方案.md)：分包策略、微信能力接入、获客闭环设计
- [开发方案 · 阿辉数码回收](docs/开发方案_阿辉数码回收.md)：功能模块分析与后端 API 接口设计（ThinkPHP8 + MySQL）

## License

个人学习演示项目，源码仅供参考交流。
