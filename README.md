# 风雨百年 · 近代中国走势

**1840—1949，一百一十年国运起伏，用 110 根年度 K 线走完。**

![风雨百年 · 近代中国走势](media/poster-landscape.jpg)

以 1840 年为基准 1000 点开出「发行价」，一年一根 K 线、一年一件大事：红涨绿跌，实体与影线是那一年的起落与高低，字幕条写明当年为何上涨、为何下调。从鸦片战争到开国大典，指数一路探底至 155.5，又在 1949 年翻倍收于 520.0（+179.57%）。

全片 2 分 31 秒，按真实 BGM 实测拍点（294 拍 / 114.84 BPM）逐拍驱动，17 个重大节点以木刻风插画与通栏标题砸屏定格；泛光、色彩分级、胶片颗粒与金尘营造暗夜行情牌质感。提供横屏 16:9 与竖屏 9:16 两种画幅。

## 在线观看

- 展映页（WorkBuddy）：<https://fengyu-bainian.app.workbuddy.host/?sharecode=U7I2XOVV4U>
- GitHub Pages：<https://junjun-9224.github.io/fengyu-bainian/>

## 展映页内容

| 区块 | 内容 |
| --- | --- |
| 首屏 | 1949 年收官 K 线作底，标题与四组数据（110 根年 K 线 / 02:31 / 17 幅插画 / 2 种画幅），底部 1840→1949 节点行情带 |
| 01 影片 | 横屏 16:9 / 竖屏 9:16 一键切换，播放中切换画幅保留进度并续播；下方列出片中四个刻度 |
| 02 木刻长卷 | 17 幅木刻风插画横向长卷，可拖拽、箭头与键盘翻阅，点开灯箱看大图与注解 |
| 03 创作手记 | 叙事 / 画面 / 声音三则，作品规格、史实依据与免责声明 |

## 运行与部署

纯静态站点，无构建步骤：

- 本地预览：`python -m http.server 8080` 或 `npm start`（`node server.js`，支持 Range 请求，推荐用于视频拖动与切画幅续播）
- WorkBuddy 托管：直接读取 `process.env.PORT`
- GitHub Pages：Settings → Pages → Deploy from a branch → `main` / `(root)`

```
fengyu-bainian/
├── index.html            展映页
├── assets/
│   ├── style.css         样式
│   ├── app.js            交互（播放器 / 长卷 / 灯箱 / 滚动显现）
│   └── fonts/            按页面用字子集化的中文衬线字体（Noto Serif SC, 298 KB）
├── media/
│   ├── fengyu-landscape.mp4   横屏 16:9 · 720p · 音效版
│   ├── fengyu-portrait.mp4    竖屏 9:16 · 720p · 音效版
│   ├── poster-*.jpg           视频封面
│   ├── hero-bg.jpg            首屏背景
│   └── plates/                17 幅木刻风插画（WebP）
├── server.js             零依赖 Node 静态服务器（支持 Range）
└── package.json
```

## 说明

- 片中指数为**叙事化演绎**，非真实统计数据，请勿作为真实经济或投资数据引用。
- 木刻风插画为示意插图，并非史料照片。
- 史实依据：张海鹏「元宝形」轨迹说、《筑梦中国》、高教社《中国近代史》分期。
- 影片与插画版权归创作者所有。
