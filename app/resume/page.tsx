import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import PrintButton from '../components/PrintButton';
import { contributionProjectCount, contributions, contributionsAsOf, email, github, representativeContributions, resumePdf } from '../content';
import { brightProject, featuredProjects, igoProject, type ProjectId } from '../featured';
import { publications } from '../publications';
import styles from './resume.module.css';

export const metadata: Metadata = {
  title: 'YongQi Li · 机器人导航与具身智能简历',
  alternates: { canonical: '/resume/' },
};

const portfolio = 'https://doribelove.github.io';
const mergedPulls =
  'https://github.com/search?q=is%3Apr+is%3Amerged+author%3ADoribelove+-user%3ADoribelove&type=pullrequests';

type ProjectDetail = {
  context?: string;
  description: string;
  result?: string;
  links: [string, string][];
};

const projectDetails: Record<ProjectId, ProjectDetail> = {
  autolabor: {
    description: '带队在 J6M 和 Jetson AGX 上集成 FAST-LIO / GNSS 定位、异物识别与 Qwen 指令解析，结合条带覆盖规划、Hybrid A* 和 TEB 实现清扫、转场与避障。',
    result: '在机坪与滑行道自主避障、回收异物，在校园道路联调导航，为厂区、地下车库和商场规划清扫路线。',
    links: [['机场实测', portfolio + '/projects/#autolabor-field'], ['场景演示', portfolio + '/projects/#autolabor-demos'], ['整车细节', portfolio + '/projects/#autolabor-hardware'], ['源码', 'https://github.com/Doribelove/autolabor-robot-nav/tree/robot_j6m_ws']],
  },
  bright: {
    description: '团队用 WALL-X 驱动双臂折叠方巾并放入收纳框，将混放的红、蓝积木分别放入黄碗和绿碗。',
    result: brightProject.simulation.summary,
    links: [['实机演示', portfolio + '/projects/#bright'], ['实机源码', brightProject.href], ['仿真演示', portfolio + '/projects/#wall-x'], ['仿真源码', brightProject.simulation.href]],
  },
  igo: {
    description: igoProject.summary,
    links: [['绕障视频', portfolio + '/projects/#igo-video'], ['ROS Index', igoProject.index], ['控制器源码', igoProject.href]],
  },
  cube: {
    description: '用 OpenCV 识别四路相机采集的魔方色块，将 Two-Phase 解法转换为双腕转动和夹爪换手动作，通过 ODrive 与 Arduino 驱动双臂复原魔方。',
    links: [['实机复原', portfolio + '/projects/#cube-tests'], ['源码', 'https://github.com/Doribelove/robot_mofang']],
  },
  'layered-planner': {
    context: 'ROS 2 / Nav2 · C++ / Python',
    description: '用拓扑图选通道、增量 D* 搜索参考线，以三次 B 样条和 SQP 优化整条路径，校验车体与转弯曲率。',
    result: '在约 4 万平方米的双区模拟地库复测 20 组任务，三轮 60/60 精确通过，耗时中位数 0.692 秒。',
    links: [['规划视频', portfolio + '/projects/#p6-video'], ['路径对照', portfolio + '/garage-b/'], ['实验报告', portfolio + '/garage-b/garage-b.pdf'], ['源码与地图', 'https://github.com/Doribelove/pudu_robot_ws/tree/main/examples/p6_garage_b']],
  },
  drone: {
    description: '2022–2024 年，主导机体结构、动力与供电设计，集成 PX4、MAVROS 和 Jetson。修改 EGO-Planner，结合 YOLOv8 与视觉伺服实现自主导航、柱面 QR 识别、抓取和投放。',
    links: [['试飞', portfolio + '/projects/#drone-field'], ['导航仿真', portfolio + '/projects/#drone-simulation'], ['夹爪模型', portfolio + '/projects/#drone-gripper']],
  },
  huawei: {
    description: '开发“不二鸟”多模态问答系统，用 BGE-M3 检索 PDF 文本、表格和图像中的证据，经 BGE reranker 重排后，由 Qwen3-VL-8B 生成带原文出处的回答。',
    result: '开放 HTTP 查询接口，公开检索服务源码与问答案例，完成华为 AI+ 致远班课程。',
    links: [['实车回放', portfolio + '/projects/#huawei-vehicle'], ['源码', 'https://github.com/Doribelove/huawei-storage-cup-mrag']],
  },
  piper: {
    context: 'ROS 2 · 端侧 VLA',
    description: '以主相机、腕部相机和关节反馈作为输入，在机器人端侧部署视觉语言动作模型。',
    result: '机械臂在候梯厅按下呼梯键、点亮指示灯，再在轿厢内调整末端姿态按下楼层键。',
    links: [['源码', 'https://github.com/Doribelove/robot_arm-main']],
  },
};

const projects = featuredProjects.map(({ id, name, category }) => ({
  ...projectDetails[id],
  id,
  title: name,
  context: projectDetails[id].context ?? category,
}));

function ProjectList({ items }: { items: typeof projects }) {
  return (
    <div className={styles.projectList}>
      {items.map((item) => (
        <article className={styles.project} key={item.id}>
          <div className={styles.entryHead}>
            <h3><a href={portfolio + '/projects/#' + item.id}>{item.title}</a></h3>
            <span className={styles.context}>{item.context}</span>
          </div>
          <p>{item.description}</p>
          {item.result && <p>{item.result}</p>}
          <div className={styles.links}>
            {item.links.map(([title, href]) => <a key={href} href={href}>{title} <ArrowUpRight size={12} aria-hidden="true" /></a>)}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Resume() {
  return (
    <main className={styles.canvas}>
      <nav className={styles.toolbar} aria-label="简历操作">
        <Link href="/"><ArrowLeft size={15} aria-hidden="true" /> 返回个人主页</Link>
        <a href={resumePdf} download><Download size={15} aria-hidden="true" /> 下载简历 PDF</a>
        <PrintButton />
      </nav>
      <article className={styles.paper}>
        <header className={styles.header}>
          <h1>YongQi Li</h1>
          <p>机器人导航与具身智能</p>
          <div className={styles.contact}>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={github}>GitHub / Doribelove</a>
            <a href={portfolio}>doribelove.github.io</a>
          </div>
        </header>

        <section className={styles.overview}>
          <h2>个人简介</h2>
          <p>我就读于电子科技大学，研究机器人导航与运动规划。我带队将国产无人清扫车开上机场机坪，验证异物回收与动态避障，也参与无人机视觉抓取、机械臂操作和 ROS 上游工具维护。</p>
        </section>
        <section className={styles.section}>
          <h2>核心完整项目</h2>
          <ProjectList items={projects.slice(0, 6)} />
        </section>

        <section className={`${styles.section} ${styles.secondPage}`}>
          <h2>核心完整项目（续）</h2>
          <ProjectList items={projects.slice(6)} />
        </section>

        <section className={styles.section}>
          <h2>研究论文</h2>
          {publications.map((paper) => (
            <article key={paper.id} className={styles.publication}>
              <div className={styles.context}>{paper.role} · {paper.status}</div>
              <h3><a href={new URL(paper.links[0].href, portfolio).href}>{paper.title}</a></h3>
              {paper.authors && <p>{paper.authors}</p>}
              <div className={styles.links}>
                {paper.links.map((link) => <a key={link.href} href={new URL(link.href, portfolio).href}>{link.name} <ArrowUpRight size={12} aria-hidden="true" /></a>)}
              </div>
            </article>
          ))}
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>上游开源贡献</h2>
            <a className={styles.all} href={mergedPulls}>全部合并记录 <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
          <p className={styles.summary}>截至 {contributionsAsOf}，{contributionProjectCount} 个上游项目已合并我的 {contributions.length} 个 PR。</p>
          <ul className={styles.contributions}>
            {representativeContributions.map((item) => (
              <li key={item.href}>
                <span>{item.project}</span>
                <a href={item.href}>{item.title} <small>#{item.number}</small></a>
              </li>
            ))}
          </ul>
          <p className={styles.membership}>开源社区成员 · <a href="https://github.com/orgs/fossasia/people?query=Doribelove">FOSSASIA</a>、<a href="https://github.com/orgs/yfosp/people?query=Doribelove">YFOSP</a></p>
        </section>
        <section className={styles.section}>
          <h2>技术栈</h2>
          <dl className={styles.stack}>
            <dt>系统与工程</dt><dd>C++、Python、Linux、Git、pytest、CI、性能剖析</dd>
            <dt>导航与控制</dt><dd>ROS 1 / 2、Nav2、TF、FAST-LIO、ICP、Hybrid A*、TEB、MPC、PX4 / MAVROS</dd>
            <dt>感知与学习</dt><dd>Jetson、OpenCV、视觉伺服、Transformers、多模态 RAG</dd>
          </dl>
        </section>
      </article>
    </main>
  );
}
