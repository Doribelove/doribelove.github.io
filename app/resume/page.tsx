import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PrintButton from '../components/PrintButton';
import { contributionProjectCount, contributions, contributionsAsOf, email, github, representativeContributions } from '../content';
import { planner } from '../planner';
import { publications } from '../publications';
import styles from './resume.module.css';

export const metadata: Metadata = {
  title: 'YongQi Li · 机器人导航与具身智能简历',
  alternates: { canonical: '/resume/' },
};

const portfolio = 'https://doribelove.github.io';
const mergedPulls =
  'https://github.com/search?q=is%3Apr+is%3Amerged+author%3ADoribelove+-user%3ADoribelove&type=pullrequests';

type Project = {
  id: string;
  title: string;
  context: string;
  description: string;
  result: string;
  links?: [string, string][];
};

const robotics: Project[] = [
  {
    id: 'bright',
    title: 'BRIGHT 具亮计划 · 双臂折巾与积木分拣',
    context: '黑客松团队项目 · WALL-X 双臂控制',
    description: '双臂在真机上将方巾连续对折两次，再由右爪将方巾放入收纳框。',
    result: '在混色积木中挑出两块红色积木放入黄碗，再将一块蓝色积木放入绿碗。',
    links: [['实机演示', portfolio + '/projects/#bright'], ['源码', 'https://github.com/Doribelove/Bright-xr']],
  },
  {
    id: 'autolabor',
    title: '净途智行 · 机场无人清扫车',
    context: '地平线挑战杯 · 项目负责人 · J6M / Jetson AGX',
    description: '集成 FAST-LIO / GNSS 定位、三路环视感知、Hybrid A* / TEB 规控和清扫执行。接入本地 Qwen 8B 与 Qt，将自然语言指令拆解为清扫任务。',
    result: '在机场机坪与滑行道的四时段测试中完成 24 次异物回收、12 次避障。覆盖测试区域为 160 m²，覆盖率达 98.0%。',
    links: [['整车细节', portfolio + '/projects/#autolabor-hardware'], ['机场测试', portfolio + '/projects/#autolabor-field'], ['源码', 'https://github.com/Doribelove/autolabor-robot-nav/tree/robot_j6m_ws']],
  },
  {
    id: 'layered-planner',
    title: '三层全局路径规划器',
    context: 'ROS 2 / Nav2 · C++ / Python',
    description: '按道路拓扑选择通道，在通道内搜索参考路径，通行条件变化时用增量 D* 更新。用三次 B 样条平滑路径，校验车体通行空间、转弯曲率与交通规则。',
    result: `10 张地图、100 个固定任务各运行三轮，300 次静态规划全部成功。地图与服务就绪后，请求耗时中位数 ${planner.medianSeconds} s，P95 为 ${planner.p95Seconds} s，进程树峰值内存中位数 ${planner.medianPeakMiB} MiB。`,
    links: [['性能对照', portfolio + '/#experiments']],
  },
  {
    id: 'cube',
    title: '双臂魔方机器人',
    context: 'OpenCV · Two-Phase · ODrive / Arduino',
    description: '用四路相机识别六面 54 个色块，将 Two-Phase 解法转换为双腕转动和夹爪换手动作。',
    result: '7 秒完成识别、求解与实体复原。获 2024 年第七届中国高校智能机器人创意大赛国家级二等奖，排名 9/55。',
    links: [['源码', 'https://github.com/Doribelove/robot_mofang']],
  },
  {
    id: 'drone',
    title: '多旋翼飞行平台与视觉抓取',
    context: '平台副队长 / 抓取项目队长 · 2022–2024',
    description: '主导机体结构、动力与供电设计，集成 PX4、MAVROS 和 Jetson。修改 EGO-Planner，结合 YOLOv8 与视觉伺服实现自主导航、柱面 QR 识别、抓取和投放。',
    result: '飞行平台有效载荷超过 1.5 kg，续航超过 20 分钟。获 2024 年四川省未来飞行器挑战赛实践类一等奖及“翱翔计划”优秀 A 结题。',
  },
];

const embodied: Project[] = [
  {
    id: 'piper',
    title: 'PiPER 六轴机械臂 · 电梯按钮操作',
    context: 'ROS 2 · 端侧 VLA',
    description: '以主相机、腕部相机和关节反馈作为输入，在机器人端侧部署视觉语言动作模型。',
    result: '机械臂在候梯厅按下呼梯键、点亮指示灯，再在轿厢内调整末端姿态按下楼层键。',
    links: [['源码', 'https://github.com/Doribelove/robot_arm-main']],
  },
  {
    id: 'wall-x',
    title: 'WALL-OSS-0.5 · 双臂 USB 插接',
    context: 'Isaac Sim 仿真 · EX001 双臂',
    description: '将 WALL-OSS-0.5 接入 EX001 双臂的 Isaac Sim 仿真，执行 USB 对准、插入与松手。',
    result: '测得插入深度 9.56 mm，双臂松手后保持插接 3.20 秒。',
    links: [['仿真源码', 'https://github.com/Doribelove/wall-x/tree/main/examples/isaac_sim']],
  },
  {
    id: 'huawei',
    title: '不二鸟 · 华为存储杯多模态检索问答',
    context: 'Qwen3-VL-8B · BGE-M3',
    description: '为 PDF 文本、表格与图像建立混合检索与重排流程，将回答绑定到原始证据，支持证据不足时拒答和 HTTP 查询。',
    result: '发布 r58 源码与问答案例。30 题本地评测中，同模型判分通过 26 题，人工核对有 25 题获原文充分支持。获华为 AI+ 致远班二等奖并完成课程结业。',
    links: [['源码', 'https://github.com/Doribelove/huawei-storage-cup-mrag']],
  },
];

function ProjectList({ items }: { items: Project[] }) {
  return (
    <div className={styles.projectList}>
      {items.map((item) => (
        <article className={styles.project} key={item.id}>
          <div className={styles.entryHead}>
            <h3><a href={portfolio + '/projects/#' + item.id}>{item.title}</a></h3>
            <span className={styles.context}>{item.context}</span>
          </div>
          <p>{item.description}</p>
          <p>{item.result}</p>
          {item.links && (
            <div className={styles.links}>
              {item.links.map(([title, href]) => <a key={href} href={href}>{title} <ArrowUpRight size={12} aria-hidden="true" /></a>)}
            </div>
          )}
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
          <ProjectList items={robotics} />
        </section>

        <section className={styles.section}>
          <h2>技术栈</h2>
          <dl className={styles.stack}>
            <dt>系统与工程</dt><dd>C++、Python、Linux、Git、pytest、CI、性能剖析</dd>
            <dt>导航与控制</dt><dd>ROS 1 / 2、Nav2、TF、FAST-LIO、ICP、Hybrid A*、TEB、MPC、PX4 / MAVROS</dd>
            <dt>感知与学习</dt><dd>Jetson、OpenCV、视觉伺服、Transformers、多模态 RAG</dd>
          </dl>
        </section>

        <section className={`${styles.section} ${styles.secondPage}`}>
          <h2>具身操作与多模态检索</h2>
          <ProjectList items={embodied} />
        </section>

        <section className={styles.section}>
          <h2>研究论文</h2>
          {publications.map((paper) => (
            <article key={paper.id} className={styles.publication}>
              <div className={styles.context}>{paper.role} · {paper.status}</div>
              <h3><a href={paper.links[0].href}>{paper.title}</a></h3>
              <p>{paper.authors}</p>
              <div className={styles.links}>
                {paper.links.map((link) => <a key={link.href} href={link.href}>{link.name} <ArrowUpRight size={12} aria-hidden="true" /></a>)}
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
      </article>
    </main>
  );
}
