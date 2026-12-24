# 一粒黄豆的旅行 · 游戏化网站原型

这是一个纯静态网站原型，可部署到 GitHub Pages。

## 本地预览
在项目目录运行：
```bash
python -m http.server 8000
```
打开 http://localhost:8000 。不要双击 index.html（浏览器会限制 fetch 读取 JSON）。

## GitHub Pages 部署
1. 在 GitHub 新建一个 Public repository，例如 `soybean-journey`。
2. 上传本项目全部文件，确保 `index.html` 位于仓库根目录。
3. 打开仓库 Settings → Pages。
4. 在 Build and deployment 中选择 Deploy from a branch。
5. Branch 选择 `main`，目录选择 `/ (root)`，保存。
6. 等待 GitHub Pages 发布，访问显示的 URL。

项目使用相对资源路径，适用于 `https://用户名.github.io/仓库名/`。
如需自定义域名，可在 Pages 设置中另行配置。

## 当前功能
- 手绘地图主场景与可点击地点
- WASD / 方向键移动小黄豆，靠近地点后按 Enter 探索
- 逐步解锁地点与路线
- 探索足迹主视图、进度环、已发现地点列表
- 背包收藏、徽章、主线任务提示
- localStorage 本地自动保存与重置
- 手机端响应式布局
- JSON 驱动节点与路线；后续可独立扩充数据

## 数据结构
- `data/nodes.json`：地点、叙事、知识线索、收藏品、来源和地图坐标
- `data/edges.json`：地点之间的有向路线

## 重要说明
1. 当前地图是原创氛围插画，地点按钮是覆盖在地图上的交互热点；尚未制作真正的逐格碰撞地图或角色行走动画。
2. 进度保存在当前浏览器本机，不会跨设备同步，也没有用户账号系统。
3. 目前是可玩的第一版原型。学术内容是简明导览，正式发布前应逐条核对原始文献、页码、史料语境和授权。
4. `FAO`、`Britannica` 等链接用于进一步阅读入口；不是每个链接都直接支持节点中的每个细节。豆腐起源等存在争议的内容已避免写成确定结论。
5. 页面使用 Google Fonts 作为可选字体来源；若网络不可用会回退到系统字体。
