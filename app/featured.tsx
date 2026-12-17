const airportAward = '机器人领域揭榜挂帅挑战杯国家级一等奖';
const cubeAward = '第七届中国高校智能机器人创意大赛国家级二等奖';
export const droneHonors = ['四川省未来飞行器大赛一等奖（队长）', '翱翔计划优秀 A 结项（副队长）'];
const droneAward = (
  <span className="inline-flex flex-wrap gap-x-4 print:gap-x-1">
    <span>{droneHonors[0]}</span>
    <span className="hidden print:inline">·</span>
    <span>{droneHonors[1]}</span>
  </span>
);
const huaweiAward = '华为 AI+ 致远班二等奖';
export const plannerTitle = (
  <>
    <span className="whitespace-nowrap">Nav2 · 超大规模地图</span>
    <span className="whitespace-nowrap">三层全局路径规划</span>
    <span className="planner-scale">（＞20 万平方米）</span>
  </>
);

export const airportProject = {
  id: 'autolabor',
  navLabel: '净途智行',
  name: '净途智行 · 机场无人清扫车',
  category: '队长 · ' + airportAward,
  image: '/media/autolabor-airport-vehicle.jpg',
  alt: '净途智行重新装配后的无人清扫车在机场机坪测试',
  summary:
    '我带队集成多源定位、异物识别和覆盖规划，在机坪与滑行道实现自主避障和异物回收，为厂区、地下车库和商场规划清扫路线，在校园道路联调导航。',
  href: 'https://github.com/Doribelove/autolabor-robot-nav/tree/robot_j6m_ws',
  tags: 'FAST-LIO / GNSS · Hybrid A* / TEB · BEV · Qwen',
} as const;

export const brightProject = {
  id: 'bright',
  navLabel: 'BRIGHT 双臂',
  name: 'BRIGHT · 双臂操作',
  category: '队长 · 具亮计划全球具身智能黑客松三等奖 · 被爱的多莉.exe',
  image: '/media/bright-towel-fold-poster.jpg',
  alt: 'BRIGHT 双臂机器人在操作台上折叠方巾',
  summary: '我们用 WALL-X 驱动双臂折叠方巾并放入收纳框，把混放的积木按颜色分碗。',
  href: 'https://github.com/Doribelove/Bright-xr',
  simulation: {
    summary: '我在 Isaac Sim 中为 EX001 开发推理接口和任务控制器，接入 WALL-OSS-0.5，实现双臂协同插接 USB。',
    href: 'https://github.com/Doribelove/wall-x/tree/main/examples/isaac_sim',
  },
  tags: 'WALL-X · 双臂协作 · 视觉语言动作模型',
} as const;

export const igoProject = {
  id: 'igo',
  navLabel: 'IGO',
  name: 'IGO · 阿克曼底盘控制',
  category: 'ROS 2 Jazzy · 源码索引收录',
  summary: '我为阿克曼底盘开发局部规划器和 Nav2 控制器插件，根据车辆转向约束生成并跟踪轨迹。',
  href: 'https://github.com/Doribelove/IGO_planner/tree/ros2-jazzy',
  index: 'https://index.ros.org/p/igo_nav2_controller/',
} as const;

export const cubeProject = {
  id: 'cube',
  navLabel: '魔方',
  name: '双臂魔方机器人',
  category: '队长 · ' + cubeAward,
  image: '/media/cube-hardware-overview.jpg',
  alt: '双臂魔方机器人整机与相机、驱动控制模块',
  summary:
    '我用多视角相机识别魔方状态，将 Two-Phase 求解步骤转为双腕转动与夹爪换手动作，驱动双臂复原魔方。',
  href: 'https://github.com/Doribelove/robot_mofang',
  tags: 'Python · OpenCV · Two-Phase · ODrive · Arduino',
} as const;

export const plannerProject = {
  id: 'layered-planner',
  navLabel: '路径规划',
  name: plannerTitle,
  category: '移动机器人导航',
  image: '/media/planner-garage-b-routes.png',
  alt: '双区模拟地库的 20 条全局路径，两条斜向通道各承担 5 组跨区任务',
  summary:
    '我用拓扑选路、增量 D* 搜索和 B 样条优化生成可行路径。在双区模拟地库中，20 组任务连续三轮全部精确通过。',
  href: 'https://github.com/Doribelove/pudu_robot_ws',
  tags: 'ROS 2 / Nav2 · 增量 D* · B 样条与 SQP',
} as const;

export const droneProject = {
  id: 'drone',
  navLabel: '无人机',
  name: '无人机视觉抓取',
  category: droneAward,
  image: '/media/drone-platform-front.jpg',
  alt: '自研四旋翼飞行平台正面，搭载绿色机载支架与前向视觉设备',
  summary:
    '我参与飞行平台设计，集成 PX4、MAVROS 和 Jetson，并带队将目标识别与视觉伺服接入飞控，实现自主导航、空中抓取和定点投放。',
  href: null,
  tags: 'PX4 · MAVROS · Jetson · EGO-Planner · YOLOv8',
} as const;

export const huaweiProject = {
  id: 'huawei',
  navLabel: '华为',
  name: '华为存储杯 · 多模态检索',
  category: '队长 · ' + huaweiAward,
  image: '/media/vehicle-task-complete.png',
  alt: '净途智行无人车完成清扫任务后的回执与覆盖轨迹',
  summary:
    '我为 PDF 文本、表格和图像建立混合检索，让回答能回到原文查证。在净途智行车端部署本地模型，将自然语言指令转成清扫、覆盖和返航动作。',
  href: 'https://github.com/Doribelove/huawei-storage-cup-mrag',
  tags: 'Python · Transformers · Qwen3-VL · BGE-M3',
} as const;

export const piperProject = {
  id: 'piper',
  navLabel: 'PiPER',
  name: 'PiPER · 六轴机械臂',
  category: '具身操作 / ROS 2',
  image: '/media/piper-gazebo.png',
  alt: 'PiPER ROS 仿真包中的 Gazebo 机械臂场景',
  summary:
    '团队将视觉语言动作模型部署到机器人端侧，结合主相机、腕部相机和关节反馈引导机械臂，在候梯厅按呼梯键，在轿厢内调整姿态并选层。',
  href: 'https://github.com/Doribelove/robot_arm-main',
  tags: 'ROS 2 · VLA · Gazebo · MuJoCo',
} as const;

export const featuredProjects = [
  airportProject,
  brightProject,
  igoProject,
  cubeProject,
  plannerProject,
  droneProject,
  huaweiProject,
  piperProject,
] as const;

export type ProjectId = (typeof featuredProjects)[number]['id'];
