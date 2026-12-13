# 大审判 · The Big Trial

一个关于 Lawrence M. Friedman《The Big Trial: Law as Public Spectacle》的数字人文网站。

把这本书拆成一座可交互的「头条审判博物馆」——从公元前 399 年苏格拉底受审，到 2002 年关塔那摩，23 宗成为公共景观的审判。

## 访问

GitHub Pages 地址：`https://<你的用户名>.github.io/<仓库名>/`

例如用户名为 `octocat`、仓库名为 `big-trial`，则网址是 `https://octocat.github.io/big-trial/`。
网址的最后一段就是仓库名——改仓库名等于改网址。

## 部署

无需购买域名、无需买服务器。只需把 `index.html` 上传到仓库根目录，
再到 Settings → Pages → Source 选 `Deploy from a branch`（main / /(root)）→ Save，
等待 1–2 分钟即可打开上面的网址。详见同目录的 `DEPLOY.txt`。

## 网站内容

- **报头首屏** — 1995 年 10 月 3 日，辛普森案「无罪」判决的报纸头版意象
- **壹 · 何为头条审判** — 公共剧场 / 教学剧场（didactic theater）的定义，O.J. 案控方故事 vs 辩方故事对照
- **贰 · 八种剧本** — 政治、腐败与欺诈、正义是否伸张、小报、名人、谜案、虫在花苞里、道德恐慌
- **叁 · 二十三宗案卷** — 可按类型筛选、按人名/地方/罪名搜索，点开看案情、判决与弗里德曼的论证
- **肆 · 法庭解剖** — SVG 法庭示意图，点击六个位置看空间如何编码权力
- **伍 · 你来判** — 五宗真实案件，只看控辩陈词后投票，再对照真实判决
- **陆 · 媒介先于案件** — 从小册子到有线电视，7 个媒介时刻与审判可见度
- **柒 · 造一个头条** — 选被告身份 + 罪名 + 年代，生成一张假头版并判断它能否成为头条

## 技术

单一 `index.html`，HTML / CSS / JavaScript 全部内联，零外部依赖，无需构建。直接双击即可在本地打开。

## 来源

内容依据 Lawrence M. Friedman, *The Big Trial: Law as Public Spectacle* (Princeton University Press, 2013)。英文引文与中文译文均标注原书页码。三宗补充例证在页面中以 ◦ 标出并在来源说明中声明。
