// 全局配置常量（占位，后续替换）
export const API_BASE_URL = 'https://elebee.biz/api/' // 真实后端地址（已HTTPS；需在微信后台 request 域名白名单登记 elebee.biz）
export const WX_APPID = 'wxfdd6d6b6ef01434b'             // 微信小程序 AppID（与 manifest.json / project.config.json 一致）
export const SHARE_TITLE = '阿辉数码回收 · 高价回收你的旧机'
export const SUBSCRIBE_TEMPLATE_IDS = []                   // TODO: 订阅消息模板 ID（订单状态/报价涨跌/提现到账）

// 静态出图模式：true 时不调任何接口（含启动静默登录），所有数据写死，图片/Logo 用占位框
// 联调后端时改为 false 即可恢复真实接口
export const USE_MOCK = true
