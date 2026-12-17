# YongQi Li · 机器人导航与算法工程

**直接打开网页简历：[https://doribelove.github.io/](https://doribelove.github.io/)**

- [下载简历 PDF](https://doribelove.github.io/YongQi-Li-Robotics-Resume.pdf) · [打印简历](https://doribelove.github.io/resume/)
- [项目图文与视频](https://doribelove.github.io/projects/)
- [论文与作者稿下载](https://doribelove.github.io/#publications)
- [GitHub 个人资料](https://github.com/Doribelove)
- [Nav2 · 超大规模地图三层全局路径规划（＞20 万平方米）](https://doribelove.github.io/projects/#layered-planner) · [P6 三层规划演示](https://doribelove.github.io/projects/#p6-video)
- [双区模拟地库 · 20 组路径对照](https://doribelove.github.io/garage-b/) · [实验报告 PDF](https://doribelove.github.io/garage-b/garage-b.pdf) · [地图与复核脚本](https://github.com/Doribelove/pudu_robot_ws/tree/main/examples/p6_garage_b)
- [IGO · 阿克曼底盘控制](https://doribelove.github.io/projects/#igo) · [连续绕障与窄门通行](https://doribelove.github.io/projects/#igo-video) · [ROS 2 Jazzy 源码索引](https://index.ros.org/p/igo_nav2_controller/)
- [无人机视觉抓取](https://doribelove.github.io/projects/#drone) · [双舵机夹爪与抓取实拍](https://doribelove.github.io/projects/#drone-gripper) · [SolidWorks 装配与设计说明](public/drone-grip/)

这是一份中文在线简历与项目作品集，包括三篇论文、八项核心完整项目、机场与厂区清扫、无人机自主作业、双臂魔方复原，以及 BRIGHT 实机与 WALL-OSS-0.5 仿真演示、39 项上游已合并贡献、技术能力和联系方式。开源贡献统计截至 2026-12-09，覆盖 14 个上游开源项目。代表性贡献包括 ROS / rosdistro 依赖校验与 Jazzy 控制器源码收录、Robotics Toolbox 轨迹计算与 SpatialMath 几何运算修复。

## 如何查看

网页发布在 **doribelove.github.io**。GitHub 仓库页面用于查看源代码。

点击首页的“下载简历 PDF”可保存两页 A4 简历。需要纸质版时，进入“打印简历”。

## 本地预览

需要 Node.js 22.13 或更新版本。

```bash
npm ci
npm run dev
```

打开终端提示的本地地址。

## 检查与发布

```bash
npm run lint
npx tsc --noEmit
npm run build
```

网站以静态文件输出到 `dist/client`。推送到 `main` 后，`.github/workflows/deploy-pages.yml` 自动构建并部署至 GitHub Pages。

## 内容维护

- `public/garage-b/` 与规划器仓库 `examples/p6_garage_b/report/` 同步。双区静态模拟图包含 20 组位姿，三轮精确通过 60/60，耗时中位数 0.692 s，P95 为 1.015 s。

- `app/content.ts`：联系方式、已合并贡献和技术能力。
- `app/page.tsx`：主页项目简介、代表作品和开源贡献。
- `app/featured.tsx`、`app/projects/page.tsx`：核心完整项目、图文和演示。
- `app/autolabor-demos.tsx`：净途智行的语义导航与多场景覆盖视频。
- `app/airport-demos.tsx`：2026 年 10 月机场回收、避障实车视频与同步数据回放。
- `app/cube-project.tsx`：双臂魔方机器人、竞赛成果与完整演示视频。
- `app/drone-project.tsx`：多旋翼飞行平台、自主抓取与无人机视觉导航演示。
- `app/publications.tsx`：论文题目、完整作者、角色、状态与链接。
- `public/papers/`：期刊作者稿及首页。
- `public/media/`：来自项目仓库与挑战杯材料的精选媒体。
- `public/evidence/contributions-20261209.json`：39 项上游已合并 PR 的贡献详情。
- `app/resume/page.tsx`：适合打印的简历版。

新增贡献时同步更新 PR 链接、合并日期与贡献统计。
