import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import AutolaborDemos from '../autolabor-demos';
import AirportDemos from '../airport-demos';
import CubeProject from '../cube-project';
import DroneProject from '../drone-project';
import PiperProject, { WallSimulation } from '../embodied-projects';
import BrightDemos from '../bright-demos';
import { airportAward, brightProject, igoProject, plannerTitle } from '../featured';

export const metadata: Metadata = {
  title: '核心完整项目与演示 · YongQi Li',
  description:
    'BRIGHT 双臂真机与仿真、净途智行无人清扫车、超大规模地图路径规划、IGO 阿克曼底盘控制、无人机抓取、双臂魔方复原和机械臂电梯操作的源码与演示。',
  alternates: { canonical: '/projects/' },
};

const photoSizes: Record<string, [number, number]> = {
  '/media/planner-garage-b-routes.png': [1488, 472],
  '/media/planner-garage-b-19.png': [1488, 472],
  '/media/autolabor-airport-field.jpg': [1600, 900],
  '/media/autolabor-airport-vehicle.jpg': [1600, 900],
  '/media/huawei-http-log.png': [1400, 1160],
  '/media/huawei-pipeline.png': [1400, 780],
  '/media/vehicle-task-parsing.png': [960, 720],
  '/media/vehicle-task-complete.png': [960, 720],
};

function Photo({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const [width, height] = photoSizes[src];
  return (
    <figure className="work-photo">
      <a href={src} target="_blank" rel="noreferrer">
        <Image
          unoptimized
          width={width}
          height={height}
          src={src}
          alt={alt}
          loading="lazy"
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <>
      <header className="site-header shell">
        <Link className="brand" href="/">
          ← YongQi Li
        </Link>
        <nav className="project-nav" aria-label="项目导航">
          <a href="#bright">BRIGHT 双臂</a>
          <a href="#layered-planner">路径规划</a>
          <a href="#igo">IGO</a>
          <a href="#autolabor">净途智行</a>
          <a href="#drone">无人机</a>
          <a href="#cube">魔方</a>
          <a href="#huawei">华为</a>
          <a href="#piper">PiPER</a>
          <Link href="/resume/">简历</Link>
        </nav>
      </header>
      <main className="shell work-page">
        <div className="work-intro">
          <h1>核心完整项目</h1>
        </div>

        <section className="work-section" id={brightProject.id} aria-labelledby="bright-heading">
          <div className="work-heading">
            <span className="eyebrow">{brightProject.category}</span>
            <h2 id="bright-heading">{brightProject.name}</h2>
            <p>EX001 双臂 · WALL-X / WALL-OSS-0.5</p>
          </div>
          <h3 className="demo-section-title">现场真机 · 折方巾、分积木</h3>
          <p className="work-lead">
            我们用 WALL-X 根据任务指令与相机画面控制双臂。机器人夹住方巾两角，翻边对折后将方巾放入框中，也能从混色积木中挑出指定颜色，分别放入对应的碗。
          </p>
          <BrightDemos />
          <div className="project-links">
            <a href={brightProject.href}>BRIGHT 真机控制与任务编排源码 ↗</a>
          </div>
          <WallSimulation />
        </section>

        <section className="work-section" id="layered-planner">
          <div className="work-heading">
            <h2>{plannerTitle}</h2>
            <p>ROS 2 / Nav2 · C++ / Python</p>
          </div>
          <p className="work-lead">
            我将全局规划分成三层。第一层按道路拓扑或自由空间粗图选通道，第二层用增量 D* 搜索二维参考线，
            第三层用三次 B 样条和信赖域 SQP 优化整条路径，再检查车体扫掠、转弯曲率和 Nav2 代价地图。
          </p>
          <h3 className="demo-section-title" id="p6-video">P6 · 三层全局规划演示 · 19 秒</h3>
          <figure className="work-video">
            <video controls playsInline preload="none" poster="/media/p6-planner-poster.jpg" aria-labelledby="p6-video" style={{ aspectRatio: "16 / 9" }}>
              <source src="/media/p6-planner.mp4" type="video/mp4" />
              <track kind="captions" src="/media/p6-planner-zh.vtt" srcLang="zh" label="中文画面说明" />
            </video>
            <figcaption>
              跟随模拟地库 B 的第 19 组任务，看三层规划器如何生成一条 296.15 米的跨区路径。片尾汇总三张地图上 40 组任务的三轮静态规划结果。
              <a href="/media/p6-planner.mp4" download>下载视频 ↗</a>
            </figcaption>
          </figure>
          <h3>双区模拟地库 · 20 组起终位姿</h3>
          <p className="work-lead">
            这次用约 4.01 万平方米的静态栅格地图复测。两个停车区错位布置，设有 195 辆停放车辆、246 根立柱和两条斜向通道。
            每区各选 5 组区内任务，另选 10 组跨区任务。每组独立规划三轮，三轮导出的轨迹一致。
          </p>
          <div className="work-stats" aria-label="双区模拟地库静态首规结果">
            <div><strong>60 / 60</strong><span>精确通过</span></div>
            <div><strong>0.692 s</strong><span>请求耗时中位数</span></div>
            <div><strong>1.015 s</strong><span>请求耗时 P95</span></div>
          </div>
          <Photo
            src="/media/planner-garage-b-routes.png"
            alt="错位双区模拟地库的二十条路径，蓝线与橙线穿过两条不同的斜向通道"
            caption="蓝色和橙色各为 5 条跨区路径，绿色和紫色为区内路径。空心圆为起点，实心圆为终点。计时包含地图同步和终验，排除地图加载与服务启动。"
          />
          <div className="work-gallery">
            <Photo
              src="/media/planner-garage-b-19.png"
              alt="第 19 组新旧路线对比，蓝线走上通道，橙线走下通道"
              caption="第 19 组。蓝线为当前路径，橙线为早期方案。两条路线的起终位姿相同。"
            />
            <div className="work-text-card">
              <h3>换一条通道，能少走多远？</h3>
              <p>第 19 组改走上通道，路径从 302.01 米缩短至 296.15 米。第 13 组则多走了 15.82 米，差异在生成参考线时就已出现。交互图可逐条对照通道、参考线和最终路径。</p>
            </div>
          </div>
          <div className="project-links">
            <a href="https://doribelove.github.io/garage-b/">交互查看 20 条路径 ↗</a>
            <a href="https://doribelove.github.io/garage-b/garage-b.pdf">地库实验报告 PDF ↗</a>
            <a href="https://github.com/Doribelove/pudu_robot_ws/tree/main/examples/p6_garage_b">模拟地图与复核脚本 ↗</a>
            <a href="https://github.com/Doribelove/pudu_robot_ws">规划器源码 ↗</a>
            <a href="https://github.com/Doribelove/pudu_robot_ws/blob/main/3YDL3-V13-P6-delivery/report/RESULTS.md">十图回归与分层实验 ↗</a>
          </div>
        </section>

        <section className="work-section" id={igoProject.id}>
          <div className="work-heading">
            <span className="eyebrow">{igoProject.category}</span>
            <h2>{igoProject.name}</h2>
            <p>ROS 2 Jazzy · Nav2 · igo_nav2_controller</p>
          </div>
          <p className="work-lead">{igoProject.summary}</p>
          <h3 className="demo-section-title" id="igo-video">IGO · 连续绕障与窄门通行 · 48 秒</h3>
          <figure className="work-video">
            <video controls playsInline preload="none" poster="/media/igo-slalom-poster.jpg" aria-labelledby="igo-video" style={{ aspectRatio: "16 / 9" }}>
              <source src="/media/igo-slalom.mp4" type="video/mp4" />
              <track kind="captions" src="/media/igo-slalom-zh.vtt" srcLang="zh" label="中文画面说明" />
            </video>
            <figcaption>
              用 ROS 2 Jazzy 分支的 IGO 控制内核做闭环仿真。车辆绕过三个交错货箱，左转 90° 后穿过 1.60 米宽的窄门，全程行驶 25.94 米。
              <a href="/media/igo-slalom.mp4" download>下载视频 ↗</a>
            </figcaption>
          </figure>
          <div className="project-links">
            <a href={igoProject.index}>ROS Index ↗</a>
            <a href={igoProject.href}>控制器源码 ↗</a>
            <a href="https://github.com/ros/rosdistro/pull/55324">rosdistro 收录记录 ↗</a>
          </div>
        </section>

        <section className="work-section" id="autolabor">
          <div className="work-heading">
            <span className="eyebrow">{airportAward} · 项目负责人</span>
            <h2>净途智行 · 机场无人清扫车</h2>
            <p>J6M + Jetson AGX · ROS Noetic · 感知、规划与清扫执行</p>
          </div>
          <p className="work-lead">
            我负责无人清扫车的整车集成，在机场机坪与滑行道联调异物回收和自主避障。针对工业厂区、地下停车场和商场布局开发覆盖清扫路线，在校园道路联调车辆导航。
            J6M 负责定位建图、覆盖规划和避障，Jetson AGX 负责视觉推理和语音任务解析。车辆使用 FAST-LIO / ICP 或双天线 GNSS 定位，通过边刷、滚刷将异物送入收集箱。
          </p>
          <div className="work-gallery">
            <div className="work-text-card">
              <h3>感知与任务理解</h3>
              <p>三路广角环视与前视深度相机提供视觉观测，经畸变矫正、垃圾识别和 BEV 坐标映射生成地面目标。语音输入结合 Qwen 8B 解析任务，组织区域覆盖、定点和扫描清扫。</p>
            </div>
            <div className="work-text-card">
              <h3>规划与作业执行</h3>
              <p>车辆按异物位置安排回收顺序，以条带路径覆盖作业区，结合 Hybrid A* 和 TEB 完成转场与局部避障。在厂区通道和地下车库的覆盖规划演示中，可以同时看到全局路线与车体行进视角。</p>
            </div>
          </div>
          <div className="project-links">
            <a href="#autolabor-hardware">查看整车细节 ↓</a>
            <a href="#autolabor-field">查看机场实车测试 ↓</a>
            <a href="#autolabor-demos">查看系统与场景演示 ↓</a>
            <a href="#huawei-vehicle">车端任务解析实车回放 ↓</a>
          </div>
          <h3 className="demo-section-title" id="autolabor-hardware">整车细节</h3>
          <figure className="work-video">
            <video controls playsInline preload="none" poster="/media/autolabor-hardware-poster.jpg" aria-labelledby="autolabor-hardware">
              <source src="/media/autolabor-hardware.mp4" type="video/mp4" />
              <track kind="captions" src="/media/autolabor-hardware-zh.vtt" srcLang="zh" label="中文画面说明" />
            </video>
            <figcaption>
              环绕展示四轮底盘与清扫机构，近看相机、车顶传感器及其安装位置。
              <a href="/media/autolabor-hardware.mp4" download>下载视频 ↗</a>
            </figcaption>
          </figure>
          <h3 className="demo-section-title" id="autolabor-field">机场实车测试</h3>
          <p className="demo-group-intro">
            机坪与滑行道作业覆盖黎明、白天、黄昏和夜晚。下面的实拍记录了车辆接近作业位置、绕过纸箱并继续行进的过程，数据回放可对照前视画面和规划轨迹。
          </p>
          <div className="work-gallery">
            <Photo
              src="/media/autolabor-airport-vehicle.jpg"
              alt="重新装配后的净途智行无人清扫车在机场机坪上的近景"
              caption="机坪上的实车，可见车顶感知设备和底盘清扫机构。"
            />
            <Photo
              src="/media/autolabor-airport-field.jpg"
              alt="无人清扫车在航站楼前的机坪开展测试"
              caption="航站楼前的机坪实车测试。"
            />
          </div>
          <AirportDemos />
          <AutolaborDemos />
          <div className="project-links">
            <a
              href="https://github.com/Doribelove/autolabor-robot-nav/tree/robot_j6m_ws"
              target="_blank"
              rel="noreferrer"
            >
              robot_j6m_ws 项目源码 <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <DroneProject />

        <CubeProject />

        <section className="work-section" id="huawei">
          <div className="work-heading">
            <h2>不二鸟 · 华为存储杯 MRAG</h2>
            <p>Transformers / Qwen3-VL-8B · BGE-M3 / BGE reranker</p>
          </div>
          <p className="work-lead">
            用户上传 PDF 后，通过 HTTP 接口提问。系统从文本、表格和图像中检索、重排候选证据，再由多模态模型阅读原文，随答案返回支持它的来源。
          </p>
          <div className="project-links">
            <a href="#huawei-vehicle">观看车端任务解析实车回放 ↓</a>
          </div>
          <Photo
            src="/media/huawei-pipeline.png"
            alt="r58 多模态检索问答系统流程图"
            caption="系统先检索和重排文档片段，再由阅读模型生成答案，并检查原文是否支持回答。"
          />
          <Photo
            src="/media/huawei-http-log.png"
            alt="r58 真实 HTTP 问题与回答记录的阅读图"
            caption="一次 HTTP 查询返回的回答和原文来源。"
          />
          <div className="project-links">
            <a
              href="https://github.com/Doribelove/huawei-storage-cup-mrag"
              target="_blank"
              rel="noreferrer"
            >
              源码、问答案例与测试结果 <ArrowUpRight size={16} />
            </a>
            <a
              href="https://github.com/Doribelove/huawei-storage-cup-mrag/blob/main/docs/DESIGN.md"
              target="_blank"
              rel="noreferrer"
            >
              系统设计 <ArrowUpRight size={16} />
            </a>
          </div>
          <h3 className="demo-section-title" id="huawei-vehicle">车端应用 · 自然语言清扫任务解析</h3>
          <p className="demo-group-intro">
            在净途智行无人车上，Jetson AGX 运行本地模型，将自然语言指令拆成可执行的清扫步骤。
            车辆依次准备作业区域、开启清扫盘、执行覆盖，再关闭清扫盘、收杆并返回起点。
          </p>
          <div className="work-gallery">
            <Photo
              src="/media/vehicle-task-parsing.png"
              alt="任务解析界面列出待执行步骤，左侧地图显示车辆的起始位置"
              caption="模型解析清扫指令，右侧列出待执行步骤。"
            />
            <Photo
              src="/media/vehicle-task-complete.png"
              alt="车辆返回起点，六个步骤全部打勾，地图上显示本次覆盖轨迹"
              caption="车辆完成清扫并返回起点，地图保留本次作业轨迹。"
            />
          </div>
          <figure className="work-video">
            <video controls playsInline preload="none" poster="/media/vehicle-task-parsing.png" aria-label="无人车本地任务解析与清扫执行全程回放">
              <source src="/media/vehicle-task-replay.mp4" type="video/mp4" />
              <track kind="captions" src="/media/vehicle-task-replay-zh.vtt" srcLang="zh" label="中文画面说明" />
            </video>
            <figcaption>
              同步查看任务回执、点云、行驶轨迹和前视画面。
              <a href="/media/vehicle-task-replay.mp4" download>下载视频 ↗</a>
            </figcaption>
          </figure>
        </section>

        <PiperProject />
      </main>
      <footer className="site-footer shell">
        <div>
          <Link href="/">← 返回主页</Link>
          <Link href="/resume/">查看简历 ↗</Link>
        </div>
      </footer>
    </>
  );
}
