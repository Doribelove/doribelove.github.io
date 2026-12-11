export const publications = [
  {
    id: 'sderi',
    title:
      'SDERI: Autonomous Navigation with Safe Subgoal Distributions and Exploration-Replanning Index in Dynamic Environments',
    authors:
      'Jingru Zhang, Mingzhu Wei, Yongqi Li, Zhenni Zeng, Min Gong, Hui Li',
    status: 'IROS 2026 · 论文编号 775',
    role: '学生二作',
    summary:
      '面向拥挤动态环境的分层自主导航：将子目标分布限制在与全局可达性一致的安全区域内，并以探索–重规划指数（ERI）联合调节采样分布与重规划时机。通过 Arena-3D 多场景实验与消融分析验证框架，项目页提供完整演示及实机部署视频。',
    links: [
      {
        name: '官方论文入口',
        href: 'https://2026.ieee-iros.org/program/contributed_talks/#eeb7f7:775',
      },
      {
        name: '官方索引',
        href: 'https://2026.ieee-iros.org/program/paper-index/?q=SDERI',
      },
      {
        name: '项目与演示视频',
        href: 'https://sites.google.com/view/sderifornavigation',
      },
    ],
  },
  {
    id: 'icus-visual-inertial-odometry',
    title: 'A Deep Feature-Based Visual-Inertial Odometry Method for Texture-Degraded Scenes',
    status: 'IEEE 国际无人系统会议（ICUS 2026）',
    role: '合著',
    links: [{ name: '论文 DOI', href: 'https://doi.org/10.1109/ICUS70319.2026.11800892' }],
  },
  {
    id: 'airport-path-planning',
    title: '通航机场动态环境下无人车路径规划方法',
    authors: 'YongQi Li，魏明珠（通讯作者），曾珍妮，张景茹，李辉，龚敏，董巾航',
    status: '《系统工程与电子技术》· 已录用',
    role: '第一作者',
    summary:
      '在 ROS move_base 中结合 Hybrid A*、Reeds–Shepp 曲线、带加加速度约束的 TEB 局部规划与 PID 跟踪校正，为机场无人车生成平滑路径，并在 Autolabor M2 实车上验证避障和轨迹跟踪。',
    links: [
      {
        name: '作者稿 PDF',
        href: '/papers/ssee-2026-1172-author-manuscript.pdf',
      },
      {
        name: '论文首页',
        href: '/papers/ssee-2026-1172-first-page.jpg',
      },
    ],
  },
];
